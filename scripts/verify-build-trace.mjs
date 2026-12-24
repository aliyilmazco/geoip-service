#!/usr/bin/env node
// Fails the build when a function would ship without the files it opens by path.

import { readFile } from "node:fs/promises";
import path from "node:path";

const DATABASES = ["data/dbip-city-lite.mmdb", "data/dbip-asn-lite.mmdb"];
const DOCUMENTED_ROUTES = ["app/api/lookup/route.ts", "app/api/lookup/[...target]/route.ts"];

const REQUIRED_FILES = {
  "app/api/lookup/route": DATABASES,
  "app/api/lookup/[...target]/route": DATABASES,
  "app/api/swagger/route": DOCUMENTED_ROUTES,
};

for (const [route, requiredFiles] of Object.entries(REQUIRED_FILES)) {
  const tracePath = path.resolve(process.cwd(), ".next/server", `${route}.js.nft.json`);
  const { files } = JSON.parse(await readFile(tracePath, "utf8"));
  const traced = new Set(
    files.map((file) => path.relative(process.cwd(), path.resolve(path.dirname(tracePath), file)))
  );
  const missing = requiredFiles.filter((file) => !traced.has(path.normalize(file)));

  if (missing.length > 0) {
    throw new Error(`[build trace] ${route} is missing ${missing.join(", ")}`);
  }
}

console.log("[build trace] functions include the databases and the OpenAPI sources");
