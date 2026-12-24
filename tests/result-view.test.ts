import assert from "node:assert/strict";
import test from "node:test";

import { buildResultView, type ResultRow, type ResultView } from "../lib/result-view";

const NOW = new Date("2026-12-24T18:15:00Z");

const ipResult = {
  status: "ok",
  lookupType: "ip",
  query: "198.51.100.7",
  ip: "198.51.100.7",
  ipType: "Public IPv4",
  country: "TR",
  countryName: "Türkiye",
  city: "Bursa",
  region: "Bursa Province",
  timezone: "Europe/Istanbul",
  coordinates: { latitude: 40.1956, longitude: 29.0601 },
  ipRange: { start: "198.51.100.0", end: "198.51.100.255", total: 256 },
  isp: {
    isp: "Example Telecom",
    organization: "Example Telecom",
    asn: "AS64500",
    asnName: "Example Telecom",
    mobile: null,
    proxy: null,
    hosting: null,
    zipCode: "Unknown",
  },
  location: {
    accuracy: "City-level (±5-50 km)",
    dataSource: "DB-IP Lite",
    lastUpdated: "2026-12-01",
    timezone: { name: "Europe/Istanbul", offset: 3 },
  },
  device: {
    browser: { name: "Chrome", fullName: "Chrome 150" },
    os: { name: "Linux", fullName: "Linux Unknown" },
    device: { fullName: "Desktop Computer" },
    engine: { fullName: "Unknown Unknown" },
    screen: { colorDepth: "Unknown (requires client-side)" },
  },
};

const websiteResult = {
  status: "ok",
  lookupType: "website",
  query: "example.com",
  ip: "198.51.100.9",
  isp: { organization: "Example Hosting" },
  security: { riskScore: 44, riskLevel: "Medium" },
  website: {
    url: "https://example.com/",
    hostname: "example.com",
    protocol: "https",
    http: { status: 200, statusText: "OK", server: "nginx", contentLength: 577 },
    tls: { daysRemaining: 1, validTo: "2027-02-22T23:53:08.000Z" },
    dns: { a: ["198.51.100.9"], aaaa: [], cname: [], ns: ["ns1.example.net"], mx: ["0 "] },
    checks: [
      { id: "a", label: "HTTPS usage", status: "pass", message: "Uses HTTPS" },
      { id: "b", label: "Meta description", status: "warn", message: "Missing", recommendation: "Add one" },
      { id: "c", label: "robots.txt", status: "info", message: "Not found" },
    ],
  },
};

const facts = (view: ResultView) =>
  Object.fromEntries(view.facts.map((row) => [row.label, row.value]));
const titles = (view: ResultView) => view.sections.map((section) => section.title);
const allRows = (view: ResultView): ResultRow[] =>
  view.sections.flatMap((section) => section.rows);

test("an IP result reads as an address and four facts", () => {
  const view = buildResultView(ipResult, { own: true, now: NOW });

  assert.equal(view.label, "Your IP address");
  assert.equal(view.heading, "198.51.100.7");
  assert.deepEqual(facts(view), {
    Location: "Bursa, Türkiye",
    Provider: "Example Telecom",
    "Local time": "21:15, Europe/Istanbul",
    Type: "Public IPv4",
  });
  assert.deepEqual(titles(view), ["Location", "Network", "Browser"]);
  assert.equal(view.map?.latitude, 40.1956);
});

test("values the API could not determine are left out", () => {
  const view = buildResultView(ipResult, { own: true, now: NOW });
  const text = JSON.stringify(view);

  assert.doesNotMatch(text, /unknown/i);
  assert.ok(!allRows(view).some((row) => row.label === "Postal code"));
  assert.ok(!allRows(view).some((row) => row.label === "Proxy"));
  assert.equal(allRows(view).find((row) => row.label === "System")?.value, "Linux");
});

test("the visitor's browser is not attached to someone else's address", () => {
  const view = buildResultView(ipResult, { now: NOW });

  assert.equal(view.label, "IP address");
  assert.ok(!titles(view).includes("Browser"));
});

test("a private address says so and shows no map", () => {
  const view = buildResultView(
    {
      status: "error",
      lookupType: "ip",
      query: "192.168.1.1",
      ip: "192.168.1.1",
      error: "Location data was not found (likely a local IP)",
      details: { reason: "Private network IP address" },
      location: {
        accuracy: "Unavailable",
        dataSource: "DB-IP Lite miss",
        lastUpdated: "2026-12-01",
      },
    },
    { now: NOW }
  );

  assert.equal(view.message, "This is a private address. It has no public location.");
  assert.equal(view.map, null);
  assert.deepEqual(view.facts, []);
  assert.deepEqual(view.sections, []);
});

test("a website result leads with status, connection, host, and checks", () => {
  const view = buildResultView(websiteResult, { now: NOW });

  assert.equal(view.heading, "example.com");
  assert.deepEqual(facts(view), {
    Status: "Online, HTTP 200",
    Connection: "HTTPS, certificate valid for 1 day",
    "Hosted by": "Example Hosting",
    Checks: "1 of 3 need attention",
  });
  assert.equal(view.sections[0].preview, "Risk 44 of 100, medium");
  assert.deepEqual(view.sections[0].rows[0], {
    label: "Meta description",
    value: "Missing",
    note: "Add one",
  });
  assert.deepEqual(view.sections[0].rows[1], {
    label: "robots.txt",
    value: "Not found",
    note: undefined,
  });
  assert.equal(view.sections.find((section) => section.title === "DNS")?.preview, "1 A, 1 NS");
});

test("website problems are stated plainly", () => {
  const { website } = websiteResult;
  const connection = (patch: object) =>
    facts(buildResultView({ ...websiteResult, website: { ...website, ...patch } }, { now: NOW }));

  assert.equal(connection({ protocol: "http" }).Connection, "HTTP, not encrypted");
  assert.equal(
    connection({ tls: { daysRemaining: -3 } }).Connection,
    "HTTPS, certificate has expired"
  );
  assert.equal(
    connection({ tls: { daysRemaining: 0, validTo: "2026-12-24T09:00:00Z" } }).Connection,
    "HTTPS, certificate has expired"
  );
  assert.equal(
    connection({ checks: website.checks.filter((check) => check.status !== "warn") }).Checks,
    "1 of 2 passed"
  );
  assert.equal(
    connection({ http: { status: 503 } }).Status,
    "Responding with an error, HTTP 503"
  );
});

test("a page title that starts with Unknown is kept", () => {
  const website = { ...websiteResult.website, meta: { title: "Unknown Pleasures" } };
  const view = buildResultView({ ...websiteResult, website }, { now: NOW });

  assert.equal(view.sections.find((section) => section.title === "Page")?.preview, "Unknown Pleasures");
});

test("an empty response does not break the page", () => {
  assert.doesNotThrow(() => buildResultView({ lookupType: "ip", ip: "" }, { own: true }));
  assert.doesNotThrow(() => buildResultView({ lookupType: "website", query: "x.test", error: "Failed" }));
});
