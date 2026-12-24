<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="Logo von GeoIP Service" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Fragen Sie eine IP-Adresse oder Website ab und sehen Sie, wo sie sich befindet, wer sie betreibt und wie sie eingerichtet ist.</b><br>
  Ein Suchfeld, ein JSON-Endpunkt, kein API-Schlüssel.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Status der Live-Website"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT-Lizenz"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <b>Deutsch</b> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Dies ist eine Übersetzung. Bei Abweichungen ist das <a href="../../README.md">englische README</a> maßgeblich.</i></p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#quick-start">Schnellstart</a> ·
  <a href="#what-it-reports">Was angezeigt wird</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Konfiguration</a> ·
  <a href="#location-data">Standortdaten</a> ·
  <a href="#deployment">Bereitstellung</a> ·
  <a href="#development">Entwicklung</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="Eine IP-Adresse mit Standort, Anbieter, Ortszeit und Karte" width="900">
</p>

<a id="highlights"></a>
## Highlights

- **Ein Suchfeld.** Geben Sie eine IPv4- oder IPv6-Adresse, eine Domain oder eine vollständige URL ein. Der Typ wird erkannt.
- **Die Antwort zuerst.** Die Seite zeigt Adresse, Ort, Anbieter und Ortszeit. Alles Weitere, auch das rohe JSON, steckt in eingeklappten Zeilen.
- **Lokale Datenbanken.** Standort- und Netzwerkdaten werden aus Dateien auf dem Server gelesen, sodass eine Adresse standardmäßig nicht an einen anderen Abfragedienst gesendet wird.
- **Website-Prüfungen.** DNS-Einträge, Weiterleitungen, Header, TLS-Zertifikat, Seitenmetadaten, `robots.txt` und `sitemap.xml` in einer Anfrage.
- **Aktuelle Daten.** Die Live-Website übernimmt jede monatliche Datenbankausgabe von selbst.
- **Eine API zum Aufbauen.** Stabile Fehlercodes, Header zur Ratenbegrenzung und ein OpenAPI-Dokument.

<a id="quick-start"></a>
## Schnellstart

Sie benötigen [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Öffnen Sie <http://localhost:3001>. Beim ersten Start werden die Standortdatenbanken heruntergeladen, entpackt etwa 135 MB. Eine Konfiguration ist nicht nötig.

<a id="what-it-reports"></a>
## Was angezeigt wird

| Ihre Eingabe | Das Ergebnis |
| --- | --- |
| Nichts | Ihre eigene Adresse mit Standort, Anbieter, Gerät, Verbindung und Risikosignalen |
| Eine IPv4- oder IPv6-Adresse | Land, Region, Stadt, Koordinaten, Zeitzone, Anbieter und ASN |
| Eine Domain oder URL | Standort des Servers, DNS-Einträge, Weiterleitungen, HTTP-Status und -Header, TLS-Zertifikat, Seitenmetadaten und eine Liste bestandener und fehlgeschlagener Prüfungen |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="Eine IP-Adresse durchläuft die Standort- und Netzwerkabfrage. Eine Website durchläuft DNS-, HTTP-, TLS- und Seitenprüfungen, und die Adresse ihres Servers erhält dieselbe Standortabfrage. Beides mündet in eine Antwort, auf der Seite und als JSON." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="Eine Website-Abfrage mit Status, Verbindung, Host und Prüfungen" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Die Details einer Website-Abfrage mit aufgeklappten Prüfungen" width="49%">
</p>

<a id="api"></a>
## API

| Endpunkt | Rückgabe |
| --- | --- |
| `GET /api/lookup` | Die Adresse, von der die Anfrage kam |
| `GET /api/lookup?target={target}` | Eine IP-Adresse, Domain oder URL; der Typ wird erkannt |
| `GET /api/lookup/{target}` | Dieselbe Abfrage mit dem Ziel im Pfad |
| `GET /api/swagger` | Das OpenAPI-Dokument |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Gekürzt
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

Jede Abfrageantwort enthält `status`, `requestId`, `timestamp` und `rateLimit`. Website-Abfragen ergänzen ein `website`-Objekt. Die [API-Referenz](https://ip.aliyilmaz.co/docs) beschreibt Parameter, Felder und Antworten.

<a id="errors"></a>
### Fehler

Eine fehlgeschlagene Abfrage enthält `"status": "error"`, eine lesbare Meldung in `error` und einen stabilen Code in `details.code`.

| HTTP | `details.code` | Bedeutung |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | Die Adresse ist gültig, hat aber keinen Standort, zum Beispiel eine private Adresse |
| 400 | `INVALID_TARGET`, `INVALID_IP` | Das Ziel ist keine IP-Adresse, Domain oder URL |
| 400 | `TARGET_NOT_ALLOWED` | Die Website verweist auf eine private oder reservierte Adresse |
| 429 | `RATE_LIMITED` | Zu viele Anfragen; warten Sie die in `Retry-After` genannten Sekunden ab |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Die Website konnte nicht geprüft werden |
| 500 | `LOOKUP_FAILED` | Ein unerwarteter Fehler |

<a id="rate-limits"></a>
### Ratenbegrenzung

Die Limits gelten pro Besucher und Minute. Kommandozeilen-Clients und Bots erhalten etwa 40 % dieser Werte.

| Anfrage | Limit | Gleiches Ziel erneut |
| --- | --- | --- |
| Ihre eigene Adresse | 20 | – |
| IP-Adresse | 12 | 6 |
| Website | 6 | 3 |
| OpenAPI-Dokument | 30 | – |

Die Antworten melden den aktuellen Stand in `X-RateLimit-Limit`, `X-RateLimit-Remaining` und `X-RateLimit-Reset`. Die Zähler liegen im Arbeitsspeicher jeder Serverinstanz.

<a id="configuration"></a>
## Konfiguration

Alle Einstellungen sind optional. Um eine zu ändern, kopieren Sie die Beispieldatei und bearbeiten Sie sie:

```bash
cp .env.example .env.local
```

| Variable | Standardwert | Zweck |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Öffentliche Adresse im OpenAPI-Dokument; wird auf Vercel automatisch erkannt |
| `SUPPORT_EMAIL` | `support@example.com` | Kontaktadresse im OpenAPI-Dokument |
| `TRUST_PROXY_HEADERS` | `false` | Die Adresse des Besuchers aus Proxy-Headern lesen; nur hinter einem Proxy aktivieren, den Sie selbst kontrollieren. Vercel benötigt das nicht |
| `GEOIP_DATA_PATH` | `data/` | Ordner mit den beiden `.mmdb`-Dateien |
| `ALLOW_INSECURE_IP_API` | `false` | Signale zu Mobilfunk, Proxy und Hosting bei `ip-api.com` abfragen. Sendet die Adresse über unverschlüsseltes HTTP; ohne diese Option sind die Felder `null` |
| `WEBSITE_TARGET_ALLOWLIST` | nicht gesetzt | Kommagetrennte Hostnamen, die auf private Adressen aufgelöst werden dürfen |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | nicht gesetzt | Abfragen mit Ziel in einer [Turso](https://turso.tech)-Datenbank speichern |
| `TURSO_LOGGING_ENABLED` | aktiv, wenn beide gesetzt sind | Auf `false` setzen, um das Speichern zu beenden |

In [`.env.example`](../../.env.example) stehen außerdem die Timeouts und Ratenlimits.

<a id="location-data"></a>
## Standortdaten

Die Städte- und Netzwerkdatenbanken stammen von [DB-IP Lite](https://db-ip.com/db/lite.php), wo jeden Monat eine neue Ausgabe erscheint. `npm run dev`, `npm test` und `npm run build` laden die neueste nach `data/` herunter, wenn sie fehlt. Eine Bereitstellung behält die Ausgabe, mit der sie gebaut wurde; `location.lastUpdated` zeigt deren Datum.

Die Live-Website hält sich selbst aktuell. In den ersten zehn Tagen jedes Monats prüft [ein zeitgesteuerter Workflow](../../.github/workflows/refresh-geo-data.yml), ob eine neue Ausgabe vorliegt, baut die Website neu und bestätigt, dass die neuen Daten ausgeliefert werden.

Kostenlose IP-Daten sind nur Näherungswerte. Land und Anbieter stimmen meist; als Stadt kann auch eine Nachbarstadt erscheinen.

<a id="privacy-and-safety"></a>
## Datenschutz und Sicherheit

- Website-Prüfungen weisen private, Loopback-, Link-Local- und andere reservierte Adressen ab und prüfen jede Weiterleitung erneut.
- Abfragen werden nur gespeichert, wenn Turso konfiguriert ist. Eine gespeicherte Zeile enthält das Ziel, die Antwort und den User-Agent, niemals die IP-Adresse des Besuchers. Eine Abfrage ohne Ziel wird nicht gespeichert.
- Die Ratenbegrenzung zählt pro IP-Adresse, im Arbeitsspeicher. Ist die Adresse unbekannt, wird ein `geoip_rlid`-Cookie mit einer aus den Browser-Headern abgeleiteten ID verwendet.
- Es gibt weder Analyse-Tools noch Werbung. Die Karte lädt ihre Bilder von OpenStreetMap.

<a id="deployment"></a>
## Bereitstellung

Auf Vercel importieren Sie das Repository und stellen es bereit; die Standardwerte funktionieren. Auf einem anderen Host:

```bash
npm ci
npm run build
npm start
```

Die App lauscht auf Port 3001. Setzen Sie `PUBLIC_APP_URL` und, falls sie hinter Ihrem eigenen Reverse-Proxy läuft, `TRUST_PROXY_HEADERS=true`. Der Build bricht ab, wenn die Datenbanken fehlen, damit keine defekte Version live geht.

<a id="development"></a>
## Entwicklung

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver auf Port 3001 |
| `npm run dev:clean` | Dasselbe, nachdem alte Build-Ausgaben gelöscht wurden |
| `npm test` | Tests |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run build` | Produktions-Build |
| `npm run update-geo` | Die neuesten Datenbanken herunterladen; mit `-- --force` erneut herunterladen |

```text
app/          Seiten, Styles und API-Routen
components/   Ergebnisansicht, Karte, Kopf- und Fußzeile, API-Referenz
lib/          Abfragen, Website-Prüfungen, Ratenlimits, Konfiguration
scripts/      Datenbank-Download, Build-Prüfungen, Entwicklungshilfen
tests/        Tests für Routen, Abfragen, Sicherheit und Seiteninhalte
```

Schlägt der Entwicklungsserver wegen eines fehlenden Chunks oder mit `MODULE_NOT_FOUND` fehl, beenden Sie ihn und führen Sie `npm run dev:clean` aus.

<a id="contributing"></a>
## Mitwirken

Fehlerberichte und Pull Requests sind willkommen. Führen Sie vor dem Öffnen eines Pull Requests `npm run lint`, `npm run typecheck`, `npm test` und `npm run build` aus; die CI führt Lint, Tests, Build und eine Abhängigkeitsprüfung aus.

<a id="license"></a>
## Lizenz

Der Code steht unter der [MIT-Lizenz](../../LICENSE). Die IP-Standort- und Netzwerkdaten stammen von [DB-IP](https://db-ip.com) und sind unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) lizenziert. Die Kartendaten stammen von den Mitwirkenden von [OpenStreetMap](https://www.openstreetmap.org/copyright).
