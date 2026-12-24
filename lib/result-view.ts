import type { LookupResult, WebsiteCheck } from "@/lib/lookup-types";
import { formatUtcOffset } from "@/lib/timezone";

export type ResultRow = {
  label: string;
  value: string | string[];
  note?: string;
  href?: string;
};

export type ResultSection = {
  title: string;
  preview: string;
  rows: ResultRow[];
};

export type ResultView = {
  label: string;
  heading: string;
  message?: string;
  facts: ResultRow[];
  map: { latitude: number; longitude: number; caption: string } | null;
  sections: ResultSection[];
};

const UNREPORTED = /^(unknown( unknown)*( \(.*\))?|unavailable|not tested|not applicable)$/i;
const numberFormat = new Intl.NumberFormat("en-US");

/** The API spells out missing values ("Unknown (requires client-side)"). */
function known(value: unknown): string | undefined {
  if (typeof value === "number") {
    return String(value);
  }

  const text = typeof value === "string" ? value.trim() : "";
  return text && !UNREPORTED.test(text) ? text : undefined;
}

/** Parsed names carry their gaps along, such as "Linux Unknown". */
function named(value: unknown) {
  return known(value)?.replace(/( unknown)+$/i, "");
}

function join(...parts: unknown[]) {
  return parts.map(known).filter(Boolean).join(", ");
}

function plural(count: number, noun: string) {
  return `${numberFormat.format(count)} ${noun}${count === 1 ? "" : noun.endsWith("s") ? "es" : "s"}`;
}

function rows(...entries: Array<[string, unknown, Partial<ResultRow>?]>) {
  return entries.flatMap(([label, value, extra]): ResultRow[] => {
    const clean = Array.isArray(value)
      ? value.map(known).filter((item): item is string => Boolean(item))
      : known(value);

    return clean?.length ? [{ label, value: clean, ...extra }] : [];
  });
}

function section(title: string, preview: string, items: ResultRow[]) {
  return items.length > 0 ? [{ title, preview, rows: items }] : [];
}

function formatDate(value: unknown, options: Intl.DateTimeFormatOptions) {
  const date = new Date(typeof value === "string" ? value : NaN);
  return Number.isNaN(date.getTime())
    ? undefined
    : new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(date);
}

const formatDay = (value: unknown) =>
  formatDate(value, { day: "numeric", month: "long", year: "numeric" });

function formatLocalTime(timeZone: string | undefined, now: Date) {
  if (!timeZone) {
    return undefined;
  }

  try {
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
    return `${time}, ${timeZone}`;
  } catch {
    return timeZone;
  }
}

function yesNo(value: unknown) {
  return typeof value === "boolean" ? (value ? "Yes" : "No") : undefined;
}

function getPlace(result: LookupResult) {
  return join(result.city, result.countryName || result.country);
}

function getProvider(result: LookupResult) {
  return known(result.isp?.organization) || known(result.isp?.isp);
}

function getMap(result: LookupResult, caption: string): ResultView["map"] {
  const point = result.coordinates || result.location?.coordinates;

  return typeof point?.latitude === "number" && typeof point?.longitude === "number"
    ? { latitude: point.latitude, longitude: point.longitude, caption }
    : null;
}

function getLocationSection(result: LookupResult) {
  const point = getMap(result, "");
  const zone = result.location?.timezone;

  if (!point && !getPlace(result)) {
    return [];
  }

  return section(
    "Location",
    known(result.location?.accuracy) || "",
    rows(
      ["City", result.city],
      ["Region", result.region],
      [
        "Country",
        result.countryName && result.country
          ? `${result.countryName} (${result.country})`
          : result.countryName || result.country,
      ],
      [
        "Coordinates",
        point && `${point.latitude.toFixed(4)}, ${point.longitude.toFixed(4)}`,
        {
          href:
            point === null
              ? undefined
              : `https://www.openstreetmap.org/?mlat=${point.latitude}&mlon=${point.longitude}#map=11/${point.latitude}/${point.longitude}`,
        },
      ],
      ["Time zone", join(result.timezone || zone?.name, zone && formatUtcOffset(zone.offset))],
      ["Accuracy", result.location?.accuracy],
      [
        "Source",
        join(
          result.location?.dataSource,
          formatDate(result.location?.lastUpdated, { month: "long", year: "numeric" })
        ),
      ]
    )
  );
}

function getNetworkSection(result: LookupResult) {
  const total = result.ipRange?.total;
  const size = typeof total === "number" ? plural(total, "address") : undefined;
  const asn = known(result.isp?.asn);
  const asnName = known(result.isp?.asnName);

  return section(
    "Network",
    join(asn, size),
    rows(
      ["Provider", getProvider(result)],
      ["ASN", asn && (asnName && asnName !== getProvider(result) ? `${asn} ${asnName}` : asn)],
      ["Range", result.ipRange && `${result.ipRange.start} to ${result.ipRange.end}`],
      ["Size", size],
      ["Mobile", yesNo(result.isp?.mobile)],
      ["Proxy", yesNo(result.isp?.proxy)],
      ["Hosting", yesNo(result.isp?.hosting)],
      ["Postal code", result.isp?.zipCode]
    )
  );
}

/** Describes the visitor, so it only belongs on the visitor's own address. */
function getBrowserSection(result: LookupResult) {
  const device = result.device ?? result.partialData?.device;
  const connection = result.connection ?? result.partialData?.connection;
  const security = result.security ?? result.partialData?.security;
  const browser = named(device?.browser?.name);
  const system = named(device?.os?.name);

  return section(
    "Browser",
    [browser, system].filter(Boolean).join(" on "),
    rows(
      ["Browser", named(device?.browser?.fullName)],
      ["System", named(device?.os?.fullName)],
      ["Device", named(device?.device?.fullName)],
      ["Engine", named(device?.engine?.fullName)],
      ["Languages", connection?.language],
      ["Do Not Track", connection?.doNotTrack],
      [
        "Looks like",
        security && (security.isBot ? "An automated client" : "A person"),
        { note: "Judged from the request headers only." },
      ],
      ["Unusual headers", security?.suspiciousHeaders]
    )
  );
}

function getWarningsSection(result: LookupResult) {
  const warnings: string[] = result.warnings ?? [];
  return section("Warnings", String(warnings.length), rows(["Incomplete", warnings]));
}

function buildIpView(result: LookupResult, own: boolean, now: Date): ResultView {
  const isPrivate = result.isLocal || /private/i.test(result.details?.reason ?? "");

  return {
    label: own ? "Your IP address" : "IP address",
    heading: result.ip || result.requestedIp || result.query,
    message: !result.error
      ? undefined
      : isPrivate
        ? "This is a private address. It has no public location."
        : `${result.error}.`.replace(/\.\.$/, "."),
    facts: rows(
      ["Location", getPlace(result)],
      ["Provider", getProvider(result)],
      ["Local time", formatLocalTime(known(result.timezone), now)],
      ["Type", result.ipType]
    ),
    map: result.error ? null : getMap(result, "Approximate location"),
    sections: [
      ...getLocationSection(result),
      ...getNetworkSection(result),
      ...(own ? getBrowserSection(result) : []),
      ...getWarningsSection(result),
    ],
  };
}

function needsAttention(check: WebsiteCheck) {
  return check.status === "warn" || check.status === "fail";
}

function formatConnection(website: LookupResult, now: Date) {
  if (website.protocol === "http") {
    // Only says how this page was reached; the site may also support HTTPS.
    return "HTTP, not encrypted";
  }

  const days = website.tls?.daysRemaining;
  if (typeof days !== "number") {
    return website.protocol === "https" ? "HTTPS" : undefined;
  }

  // The API rounds days up, so a certificate that ended today still counts 0.
  return days < 0 || new Date(website.tls?.validTo ?? NaN) <= now
    ? "HTTPS, certificate has expired"
    : `HTTPS, certificate valid for ${plural(days, "day")}`;
}

function describeCheck(check: WebsiteCheck): [string, string, Partial<ResultRow>] {
  const { label, message, recommendation } = check;

  return recommendation === `Add the ${label} header`
    ? [label, recommendation, {}]
    : [label, message, { note: recommendation }];
}

function getChecksSection(result: LookupResult, checks: WebsiteCheck[]) {
  const security = result.security;

  return section(
    "Checks",
    security ? `Risk ${security.riskScore} of 100, ${security.riskLevel.toLowerCase()}` : "",
    rows(
      ...checks.filter(needsAttention).map(describeCheck),
      ...checks.filter((check) => check.status === "info").map(describeCheck),
      ["Passed", checks.filter((check) => check.status === "pass").map((check) => check.label)]
    )
  );
}

function buildWebsiteView(result: LookupResult, now: Date): ResultView {
  const website: LookupResult = result.website ?? {};
  const { http = {}, meta = {}, tls = {}, dns = {}, assets = {} } = website;
  const checks: WebsiteCheck[] = website.checks ?? [];
  const failing = checks.filter(needsAttention).length;
  const passed = checks.filter((check) => check.status === "pass").length;
  const status = typeof http.status === "number" ? join(`HTTP ${http.status}`) : undefined;
  const addresses: LookupResult[] = website.resolvedIps ?? [];
  const records = (name: string) =>
    ((dns[name] as string[] | undefined) ?? []).filter((record) => /[a-z\d]\.|:/i.test(record));

  return {
    label: "Website",
    heading: website.hostname || result.query,
    message: result.error,
    facts: rows(
      ["Status", status && `${http.status < 400 ? "Online" : "Responding with an error"}, ${status}`],
      ["Connection", formatConnection(website, now)],
      ["Hosted by", getProvider(result)],
      [
        "Checks",
        checks.length > 0 &&
          (failing > 0
            ? `${failing} of ${checks.length} need attention`
            : `${passed} of ${checks.length} passed`),
      ]
    ),
    map: getMap(result, "Approximate server location"),
    sections: [
      ...getChecksSection(result, checks),
      ...section(
        "DNS",
        ["a", "aaaa", "cname", "ns", "mx"]
          .filter((name) => records(name).length > 0)
          .map((name) => `${records(name).length} ${name.toUpperCase()}`)
          .join(", "),
        rows(
          ["A", records("a")],
          ["AAAA", records("aaaa")],
          ["CNAME", records("cname")],
          ["NS", records("ns")],
          ["MX", records("mx")]
        )
      ),
      ...section(
        "Response",
        join(http.status, http.server),
        rows(
          ["Final URL", website.url, { href: website.url }],
          [
            "Redirects",
            website.redirects?.map(
              (step: { status: number; to: string }) => `${step.status} to ${step.to}`
            ),
          ],
          ["Status", http.status && `${http.status} ${http.statusText ?? ""}`],
          ["Size", typeof http.contentLength === "number" && plural(http.contentLength, "byte")],
          ...Object.entries(http.headers ?? {}).map(
            ([name, value]): [string, unknown] => [name, value]
          )
        )
      ),
      ...section(
        "Certificate",
        tls.validTo ? `Until ${formatDay(tls.validTo)}` : known(tls.error) || "",
        rows(
          ["Issued to", tls.subject],
          ["Issued by", tls.issuer],
          ["Valid from", formatDay(tls.validFrom)],
          ["Valid until", formatDay(tls.validTo)],
          ["Covers", tls.san?.map((name: string) => name.replace(/^DNS:/, ""))],
          ["Problem", tls.error]
        )
      ),
      ...section(
        "Page",
        known(meta.title) || "",
        rows(
          ["Title", meta.title],
          ["Description", meta.description],
          ["Language", meta.lang],
          ["Canonical", meta.canonical],
          ["Robots", meta.robots],
          ["Generator", meta.generator],
          ["Social title", meta.openGraph?.title],
          ["Social image", meta.openGraph?.image],
          ["robots.txt", assets.robotsTxt],
          ["sitemap.xml", assets.sitemapXml]
        )
      ),
      ...section(
        "Servers",
        plural(addresses.length, "address"),
        rows(
          ...addresses.map((entry): [string, unknown] => [
            entry.ip,
            join(getProvider(entry), getPlace(entry)) || "No location data",
          ])
        )
      ),
      ...getWarningsSection(result),
    ],
  };
}

/** Turns an API response into the few lines the page shows, plus its details. */
export function buildResultView(
  result: LookupResult,
  { own = false, now = new Date() }: { own?: boolean; now?: Date } = {}
): ResultView {
  return result.lookupType === "website"
    ? buildWebsiteView(result, now)
    : buildIpView(result, own, now);
}
