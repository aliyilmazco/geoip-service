<p align="center">
  <img src="public/brand/geoip-service-logo.svg" alt="GeoIP Service logo" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Look up an IP address or a website and see where it is, who runs it, and how it is set up.</b><br>
  One search box, one JSON endpoint, no API key.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Live site status"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT license"></a>
</p>

<p align="center">
  <b>English</b> ·
  <a href="docs/i18n/README.tr.md">Türkçe</a> ·
  <a href="docs/i18n/README.es.md">Español</a> ·
  <a href="docs/i18n/README.de.md">Deutsch</a> ·
  <a href="docs/i18n/README.fr.md">Français</a> ·
  <a href="docs/i18n/README.pt-BR.md">Português (Brasil)</a> ·
  <a href="docs/i18n/README.ru.md">Русский</a> ·
  <a href="docs/i18n/README.zh-CN.md">简体中文</a> ·
  <a href="docs/i18n/README.ja.md">日本語</a> ·
  <a href="docs/i18n/README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-it-reports">What it reports</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#location-data">Location data</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="#development">Development</a>
</p>

<p align="center">
  <img src="public/brand/screenshot-hero.png" alt="An IP address with its location, provider, local time, and map" width="900">
</p>

## Highlights

- **One search box.** Enter an IPv4 or IPv6 address, a domain, or a full URL. The type is detected.
- **The answer first.** The page shows the address, place, provider, and local time. Everything else, including the raw JSON, waits in collapsed rows.
- **Local databases.** Location and network data are read from files on the server, so by default an address is not sent to another lookup service.
- **Website checks.** DNS records, redirects, headers, TLS certificate, page metadata, `robots.txt`, and `sitemap.xml` in one request.
- **Current data.** The live site picks up every monthly database release by itself.
- **An API you can build on.** Stable error codes, rate limit headers, and an OpenAPI document.

## Quick start

You need [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Open <http://localhost:3001>. The first start downloads the location databases, about 135 MB unpacked. No configuration is needed.

## What it reports

| You enter | You get |
| --- | --- |
| Nothing | Your own address, with its location, provider, device, connection, and risk signals |
| An IPv4 or IPv6 address | Country, region, city, coordinates, time zone, provider, and ASN |
| A domain or URL | The location of its server, DNS records, redirects, HTTP status and headers, TLS certificate, page metadata, and a list of passed and failed checks |

<p align="center">
  <img src="public/brand/how-it-works.svg" alt="An IP address goes through the location and network lookups. A website goes through DNS, HTTP, TLS, and page checks, and the address of its server gets the same location lookup. Both end in one answer, on the page and as JSON." width="900">
</p>

<p align="center">
  <img src="public/brand/screenshot-analysis.png" alt="A website lookup with its status, connection, host, and checks" width="49%">
  <img src="public/brand/screenshot-details.png" alt="The details of a website lookup, with the checks opened" width="49%">
</p>

## API

| Endpoint | Returns |
| --- | --- |
| `GET /api/lookup` | The address the request came from |
| `GET /api/lookup?target={target}` | An IP address, domain, or URL; the type is detected |
| `GET /api/lookup/{target}` | The same lookup with the target in the path |
| `GET /api/swagger` | The OpenAPI document |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Shortened
{
  "status": "ok",
  "lookupType": "ip",
  "query": "8.8.8.8",
  "ip": "8.8.8.8",
  "country": "US",
  "countryName": "United States",
  "city": "Mountain View",
  "timezone": "America/Los_Angeles",
  "coordinates": { "latitude": 37.422, "longitude": -122.085 },
  "isp": { "organization": "Google LLC", "asn": "AS15169" },
  "location": {
    "accuracy": "City-level (±5-50 km)",
    "dataSource": "DB-IP Lite",
    "lastUpdated": "2026-12-01"
  }
}
```

Every lookup response carries `status`, `requestId`, `timestamp`, and `rateLimit`. Website lookups add a `website` object. The [API reference](https://ip.aliyilmaz.co/docs) describes the parameters, fields, and responses.

### Errors

A failed lookup has `"status": "error"`, a readable `error`, and a stable `details.code`.

| HTTP | `details.code` | Meaning |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | The address is valid but has no location, for example a private one |
| 400 | `INVALID_TARGET`, `INVALID_IP` | The target is not an IP address, domain, or URL |
| 400 | `TARGET_NOT_ALLOWED` | The website points to a private or reserved address |
| 429 | `RATE_LIMITED` | Too many requests; wait for the seconds in `Retry-After` |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | The website could not be checked |
| 500 | `LOOKUP_FAILED` | An unexpected error |

### Rate limits

Limits apply per visitor and minute. Command-line clients and bots get about 40% of these values.

| Request | Limit | Same target again |
| --- | --- | --- |
| Your own address | 20 | – |
| IP address | 12 | 6 |
| Website | 6 | 3 |
| OpenAPI document | 30 | – |

Responses report the current state in `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`. The counters live in the memory of each server instance.

## Configuration

Every setting is optional. To change one, copy the example file and edit it:

```bash
cp .env.example .env.local
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Public address in the OpenAPI document; detected on Vercel |
| `SUPPORT_EMAIL` | `support@example.com` | Contact address in the OpenAPI document |
| `TRUST_PROXY_HEADERS` | `false` | Read the visitor's address from proxy headers; turn it on only behind a proxy you control. Vercel does not need it |
| `GEOIP_DATA_PATH` | `data/` | Folder with the two `.mmdb` files |
| `ALLOW_INSECURE_IP_API` | `false` | Ask `ip-api.com` for mobile, proxy, and hosting signals. Sends the address over plain HTTP; without it these fields are `null` |
| `WEBSITE_TARGET_ALLOWLIST` | not set | Comma-separated hostnames that may resolve to private addresses |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | not set | Store target lookups in a [Turso](https://turso.tech) database |
| `TURSO_LOGGING_ENABLED` | on when both are set | Set to `false` to stop storing |

[`.env.example`](.env.example) also lists the timeouts and rate limits.

## Location data

The city and network databases come from [DB-IP Lite](https://db-ip.com/db/lite.php), which publishes a new release every month. `npm run dev`, `npm test`, and `npm run build` download the newest one into `data/` when it is missing. A deployment keeps the release it was built with, and `location.lastUpdated` shows its date.

The live site stays current by itself. In the first ten days of each month, [a scheduled workflow](.github/workflows/refresh-geo-data.yml) checks for a new release, rebuilds the site, and confirms that the new data is being served.

Free IP data is approximate. The country and provider are usually right; the city can be a neighboring one.

## Privacy and safety

- Website checks refuse private, loopback, link-local, and other reserved addresses, and test every redirect again.
- Lookups are stored only when Turso is configured. A stored row holds the target, the response, and the user agent, never the visitor's IP address. A lookup without a target is not stored.
- The rate limit counts by IP address, in memory. When the address is unknown, it uses a `geoip_rlid` cookie with an ID derived from the browser's headers.
- There is no analytics or advertising. The map loads its images from OpenStreetMap.

## Deployment

On Vercel, import the repository and deploy; the defaults work. On another host:

```bash
npm ci
npm run build
npm start
```

The app listens on port 3001. Set `PUBLIC_APP_URL`, and `TRUST_PROXY_HEADERS=true` if it runs behind your own reverse proxy. The build stops if the databases are missing, so a broken release does not go live.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on port 3001 |
| `npm run dev:clean` | The same, after clearing old build output |
| `npm test` | Test suite |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Production build |
| `npm run update-geo` | Download the newest databases; add `-- --force` to download again |

```text
app/          Pages, styles, and API routes
components/   Result view, map, header and footer, API reference
lib/          Lookups, website checks, rate limits, configuration
scripts/      Database download, build checks, development helpers
tests/        Tests for the routes, lookups, security, and page content
```

If the development server fails with a missing chunk or `MODULE_NOT_FOUND`, stop it and run `npm run dev:clean`.

## Contributing

Bug reports and pull requests are welcome. Before you open a pull request, run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`; CI runs the lint, tests, build, and a dependency audit.

## License

The code is released under the [MIT License](LICENSE). IP location and network data by [DB-IP](https://db-ip.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Map data by [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
