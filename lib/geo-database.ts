import fs from "node:fs";
import path from "node:path";

import tzLookup from "@photostructure/tz-lookup";
import { Reader, type AsnResponse, type CityResponse } from "mmdb-lib";

import { logEvent } from "@/lib/logger";

export const GEOIP_DATA_SOURCE = "DB-IP Lite";

const CITY_DATABASE = "dbip-city-lite.mmdb";
const ASN_DATABASE = "dbip-asn-lite.mmdb";
const DATABASE_FILES = [CITY_DATABASE, ASN_DATABASE] as const;

export type GeoIPRuntimeStatus = {
  status: "ready" | "unavailable";
  reason?: "data_files_missing" | "database_load_failed" | "lookup_failed";
  dataDirectory: string | null;
  checkedPaths: string[];
  missingFiles: string[];
  databaseDate: string | null;
  message?: string;
  lastLookupError?: string | null;
};

export interface GeoIPResult {
  country?: string;
  region?: string;
  timezone?: string;
  city?: string;
  ll?: [number, number];
  range?: [number, number];
}

export interface AsnResult {
  asn: string;
  organization: string;
}

type ResolveGeoIPDataDirectoryOptions = {
  cwd?: string;
  envPath?: string | null;
  pathExists?: (candidatePath: string) => boolean;
};

type GeoDatabases = {
  city: Reader<CityResponse>;
  asn: Reader<AsnResponse>;
};

let databases: GeoDatabases | null = null;
let runtimeStatus: GeoIPRuntimeStatus | null = null;

export function resolveGeoIPDataDirectory(
  options: ResolveGeoIPDataDirectoryOptions = {}
) {
  const cwd = options.cwd || process.cwd();
  const pathExists = options.pathExists || fs.existsSync;
  const envPath = (options.envPath ?? process.env.GEOIP_DATA_PATH ?? "").trim();
  const checkedPaths = [
    ...(envPath ? [path.resolve(cwd, envPath)] : []),
    path.resolve(cwd, "data"),
  ];
  let missingFiles: string[] = [...DATABASE_FILES];

  for (const candidatePath of checkedPaths) {
    const missing = DATABASE_FILES.filter(
      (fileName) => !pathExists(path.join(candidatePath, fileName))
    );

    if (missing.length === 0) {
      return { dataDirectory: candidatePath, checkedPaths, missingFiles: [] };
    }

    if (missing.length < missingFiles.length) {
      missingFiles = missing;
    }
  }

  return { dataDirectory: null, checkedPaths, missingFiles };
}

function initialize(): GeoIPRuntimeStatus {
  if (runtimeStatus) {
    return runtimeStatus;
  }

  const { dataDirectory, checkedPaths, missingFiles } = resolveGeoIPDataDirectory();
  const unavailable = (
    reason: NonNullable<GeoIPRuntimeStatus["reason"]>,
    message: string
  ): GeoIPRuntimeStatus => {
    logEvent("error", "geoip.init_failed", { reason, message, checkedPaths, missingFiles });
    return {
      status: "unavailable",
      reason,
      dataDirectory,
      checkedPaths,
      missingFiles,
      databaseDate: null,
      message,
      lastLookupError: null,
    };
  };

  if (!dataDirectory) {
    runtimeStatus = unavailable(
      "data_files_missing",
      "GeoIP data files were not found in any known runtime directory."
    );
    return runtimeStatus;
  }

  try {
    const city = new Reader<CityResponse>(
      fs.readFileSync(path.join(dataDirectory, CITY_DATABASE))
    );
    const asn = new Reader<AsnResponse>(
      fs.readFileSync(path.join(dataDirectory, ASN_DATABASE))
    );

    databases = { city, asn };
    runtimeStatus = {
      status: "ready",
      dataDirectory,
      checkedPaths,
      missingFiles,
      databaseDate: city.metadata.buildEpoch.toISOString(),
      lastLookupError: null,
    };
  } catch (error) {
    runtimeStatus = unavailable(
      "database_load_failed",
      error instanceof Error ? error.message : String(error)
    );
  }

  return runtimeStatus;
}

function readRecord<T>(ip: string, read: (loaded: GeoDatabases) => T): T | null {
  const status = initialize();

  if (!databases) {
    return null;
  }

  try {
    const record = read(databases);
    runtimeStatus = { ...status, reason: undefined, message: undefined, lastLookupError: null };
    return record;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    runtimeStatus = { ...status, reason: "lookup_failed", message, lastLookupError: message };
    logEvent("warn", "geoip.lookup_failed", { ip, message });
    return null;
  }
}

function getIpv4Range(ip: string, prefixLength: number): [number, number] | undefined {
  if (ip.includes(":") || prefixLength < 1 || prefixLength > 32) {
    return undefined;
  }

  const address = ip.split(".").reduce((value, part) => value * 256 + Number(part), 0);
  const size = 2 ** (32 - prefixLength);
  const start = Math.floor(address / size) * size;

  return [start, start + size - 1];
}

function getTimeZone(latitude: number, longitude: number) {
  try {
    return tzLookup(latitude, longitude);
  } catch {
    return undefined;
  }
}

export function getGeoIPRuntimeStatus(): GeoIPRuntimeStatus {
  return { ...initialize() };
}

export function lookupIP(ip: string): GeoIPResult | null {
  return readRecord(ip, ({ city }) => {
    const [record, prefixLength] = city.getWithPrefixLength(ip);
    const country = record?.country?.iso_code;

    // DB-IP marks unallocated space with the placeholder country "ZZ".
    if (!record || !country || country === "ZZ") {
      return null;
    }

    const { latitude, longitude } = record.location ?? {};
    const hasCoordinates = typeof latitude === "number" && typeof longitude === "number";

    return {
      country,
      region: record.subdivisions?.[0]?.names?.en,
      city: record.city?.names?.en,
      timezone: hasCoordinates ? getTimeZone(latitude, longitude) : undefined,
      ll: hasCoordinates ? [latitude, longitude] : undefined,
      range: getIpv4Range(ip, prefixLength),
    };
  });
}

export function lookupAsn(ip: string): AsnResult | null {
  return readRecord(ip, ({ asn }) => {
    const record = asn.get(ip);

    if (!record?.autonomous_system_number) {
      return null;
    }

    return {
      asn: `AS${record.autonomous_system_number}`,
      organization: record.autonomous_system_organization || "Unknown",
    };
  });
}
