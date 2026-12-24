import assert from "node:assert/strict";
import test from "node:test";

import {
  getGeoIPRuntimeStatus,
  lookupAsn,
  lookupIP,
  resolveGeoIPDataDirectory,
  type GeoIPRuntimeStatus,
} from "../lib/geo-database";
import {
  buildLocationAnalysis,
  buildLocationDiagnosis,
  buildResolvedIpSummary,
  calculateIpRange,
  getCountryName,
  getIspInfo,
  getLocationDataSourceLabel,
} from "../lib/ip-analysis";
import type { IspInfo } from "../lib/lookup-types";

function buildUnknownIspInfo(): IspInfo {
  return {
    isp: "Unknown",
    organization: "Unknown",
    asn: "Unknown",
    asnName: "Unknown",
    mobile: null,
    proxy: null,
    hosting: null,
    zipCode: "Unknown",
    locationData: null,
  };
}

test("resolveGeoIPDataDirectory prefers an explicit usable data path", () => {
  const result = resolveGeoIPDataDirectory({
    cwd: "/repo",
    envPath: "./custom-geoip",
    pathExists: (candidatePath) => candidatePath.startsWith("/repo/custom-geoip/"),
  });

  assert.equal(result.dataDirectory, "/repo/custom-geoip");
});

test("resolveGeoIPDataDirectory reports missing data when no runtime path is usable", () => {
  const result = resolveGeoIPDataDirectory({
    cwd: "/repo",
    envPath: null,
    pathExists: () => false,
  });

  assert.equal(result.dataDirectory, null);
  assert.deepEqual(result.checkedPaths, ["/repo/data"]);
  assert.deepEqual(result.missingFiles, ["dbip-city-lite.mmdb", "dbip-asn-lite.mmdb"]);
});

test("buildLocationAnalysis marks missing geographic data as unavailable", () => {
  const location = buildLocationAnalysis(
    null,
    "GeoIP unavailable",
    new Date("2026-01-15T12:00:00.000Z"),
    "GeoIP database files were not available at runtime. Optional ISP enrichment is disabled."
  );

  assert.equal(location.accuracy, "Unavailable");
  assert.equal(location.confidence, "No geographic match");
  assert.equal(
    location.diagnosis,
    "GeoIP database files were not available at runtime. Optional ISP enrichment is disabled."
  );
  assert.equal(location.coordinates, null);
  assert.equal(location.timezone, null);
});

test("buildLocationDiagnosis explains runtime GeoIP failures", () => {
  const geoipStatus: GeoIPRuntimeStatus = {
    status: "unavailable",
    reason: "data_files_missing",
    dataDirectory: null,
    checkedPaths: ["/repo/data"],
    missingFiles: ["dbip-city-lite.mmdb", "dbip-asn-lite.mmdb"],
    databaseDate: null,
    message: "GeoIP data files were not found in any known runtime directory.",
    lastLookupError: null,
  };

  const diagnosis = buildLocationDiagnosis(
    null,
    buildUnknownIspInfo(),
    geoipStatus
  );
  const dataSource = getLocationDataSourceLabel(
    null,
    buildUnknownIspInfo(),
    geoipStatus
  );

  assert.match(diagnosis || "", /GeoIP database files were not available at runtime\./);
  assert.match(diagnosis || "", /Optional ISP enrichment is disabled\./);
  assert.equal(dataSource, "GeoIP unavailable");
});

test("the installed databases resolve well-known public addresses", () => {
  const status = getGeoIPRuntimeStatus();
  const ipv4 = lookupIP("8.8.8.8");
  const ipv6 = lookupIP("2001:4860:4860::8888");

  assert.equal(status.status, "ready");
  assert.equal(ipv4?.country, "US");
  assert.match(ipv4?.timezone || "", /^America\//);
  assert.ok(ipv6?.country);
  assert.equal(ipv6?.range, undefined);
  assert.equal(lookupAsn("8.8.8.8")?.asn, "AS15169");
  assert.equal(lookupAsn("1.1.1.1")?.asn, "AS13335");
});

test("lookupIP returns an IPv4 range that contains the address", () => {
  const range = lookupIP("8.8.8.8")?.range;
  assert.ok(range);

  const address = 8 * 256 ** 3 + 8 * 256 ** 2 + 8 * 256 + 8;
  assert.ok(range[0] <= address && address <= range[1]);
  assert.match(calculateIpRange(range).start, /^8\.8\./);
});

test("lookupIP returns null for addresses without a public record", () => {
  assert.equal(lookupIP("10.0.0.1"), null);
  assert.equal(lookupIP("127.0.0.1"), null);
});

test("getIspInfo reports the network and leaves unmeasured signals empty", async () => {
  const network = await getIspInfo("8.8.8.8");

  assert.equal(network.asn, "AS15169");
  assert.match(network.organization, /Google/);
  assert.equal(network.proxy, null);
  assert.equal(network.mobile, null);
  assert.equal(network.hosting, null);
});

test("getCountryName covers every ISO region and keeps unknown input", () => {
  assert.equal(getCountryName("IS"), "Iceland");
  assert.equal(getCountryName("NL"), "Netherlands");
  assert.equal(getCountryName(""), "");
});

test("buildLocationAnalysis reports the real database release date", () => {
  const location = buildLocationAnalysis(
    { ll: [37.4, -122.1], timezone: "America/Los_Angeles" },
    "DB-IP Lite",
    new Date("2026-12-24T12:00:00.000Z"),
    undefined,
    "2026-12-01T03:00:00.000Z"
  );

  assert.equal(location.lastUpdated, "2026-12-01");
});

test("buildResolvedIpSummary keeps public GeoIP data for website IPs", async () => {
  const summary = await buildResolvedIpSummary("8.8.8.8");

  assert.equal(summary.country, "US");
  assert.equal(summary.countryName, "United States");
  assert.equal(summary.location?.dataSource, "DB-IP Lite");
  assert.equal(summary.location?.diagnosis, undefined);
  assert.ok(summary.coordinates);
});
