#!/usr/bin/env node
// Downloads the monthly DB-IP Lite databases (CC BY 4.0) into ./data.
// Runs before dev, test, and build; a build without usable data must fail.

import { createWriteStream } from "node:fs";
import { mkdir, readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGunzip } from "node:zlib";

import { Reader } from "mmdb-lib";

const DATA_DIR = path.resolve(process.cwd(), "data");
const BASE_URL = "https://download.db-ip.com/free";
const DOWNLOAD_TIMEOUT_MS = 180_000;
const MAX_FILE_BYTES = 400 * 1024 * 1024;
const PROBE_IP = "8.8.8.8";
const force = process.argv.includes("--force");

const DATABASES = [
  {
    edition: "dbip-city-lite",
    isUsable: (record) => Boolean(record?.country?.iso_code && record?.location),
  },
  {
    edition: "dbip-asn-lite",
    isUsable: (record) => Boolean(record?.autonomous_system_number),
  },
];

function getReleaseMonths(now = new Date()) {
  // The new release can appear a few hours into the first day of the month.
  return [0, 1].map((offset) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    return date.toISOString().slice(0, 7);
  });
}

async function readDatabase(filePath, database) {
  const reader = new Reader(await readFile(filePath));

  if (!database.isUsable(reader.get(PROBE_IP))) {
    throw new Error(`${database.edition} returned no usable record for ${PROBE_IP}`);
  }

  return reader.metadata.buildEpoch.toISOString().slice(0, 7);
}

function limitBytes(maxBytes) {
  let total = 0;

  return new Transform({
    transform(chunk, _encoding, callback) {
      total += chunk.length;
      callback(total > maxBytes ? new Error("Database is larger than expected") : null, chunk);
    },
  });
}

async function download(database, month) {
  const targetPath = path.join(DATA_DIR, `${database.edition}.mmdb`);
  const temporaryPath = `${targetPath}.${process.pid}.tmp`;
  const url = `${BASE_URL}/${database.edition}-${month}.mmdb.gz`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });

    if (!response.ok || !response.body) {
      throw new Error(`${url} answered ${response.status}`);
    }

    await pipeline(
      Readable.fromWeb(response.body),
      createGunzip(),
      limitBytes(MAX_FILE_BYTES),
      createWriteStream(temporaryPath)
    );
    await readDatabase(temporaryPath, database);
    await rename(temporaryPath, targetPath);
  } finally {
    await rm(temporaryPath, { force: true });
  }
}

async function ensureDatabase(database) {
  const [currentMonth, previousMonth] = getReleaseMonths();
  const targetPath = path.join(DATA_DIR, `${database.edition}.mmdb`);
  const installedMonth = await readDatabase(targetPath, database).catch(() => null);

  if (!force && installedMonth === currentMonth) {
    console.log(`[geo data] ${database.edition} ${installedMonth} is current`);
    return;
  }

  const errors = [];

  for (const month of [currentMonth, previousMonth]) {
    if (!force && installedMonth === month) {
      console.log(`[geo data] keeping ${database.edition} ${installedMonth}`);
      return;
    }

    try {
      await download(database, month);
      console.log(`[geo data] downloaded ${database.edition} ${month}`);
      return;
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  throw new Error(`Could not install ${database.edition}: ${errors.join("; ")}`);
}

await mkdir(DATA_DIR, { recursive: true });
await Promise.all(DATABASES.map(ensureDatabase));
