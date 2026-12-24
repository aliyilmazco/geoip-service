<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="GeoIP Service 로고" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>IP 주소나 웹사이트를 조회해 어디에 있는지, 누가 운영하는지, 어떻게 설정되어 있는지 확인하세요.</b><br>
  검색창 하나, JSON 엔드포인트 하나, API 키는 필요 없습니다.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="운영 중인 사이트 상태"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT 라이선스"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <b>한국어</b>
</p>

<p align="center"><i>이 문서는 번역본입니다. 내용이 다를 경우 <a href="../../README.md">영어 README</a>가 기준입니다.</i></p>

<p align="center">
  <a href="#highlights">주요 기능</a> ·
  <a href="#quick-start">빠른 시작</a> ·
  <a href="#what-it-reports">제공 정보</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">설정</a> ·
  <a href="#location-data">위치 데이터</a> ·
  <a href="#deployment">배포</a> ·
  <a href="#development">개발</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="위치, 통신 사업자, 현지 시각, 지도가 함께 표시된 IP 주소" width="900">
</p>

<a id="highlights"></a>
## 주요 기능

- **검색창 하나.** IPv4 또는 IPv6 주소, 도메인, 전체 URL을 입력하세요. 유형은 자동으로 판별합니다.
- **답을 먼저.** 페이지에는 주소, 장소, 통신 사업자, 현지 시각이 표시됩니다. 원본 JSON을 비롯한 나머지 정보는 접힌 행에 있습니다.
- **로컬 데이터베이스.** 위치와 네트워크 데이터는 서버의 파일에서 읽으므로, 기본적으로 주소를 다른 조회 서비스로 보내지 않습니다.
- **웹사이트 검사.** DNS 레코드, 리디렉션, 헤더, TLS 인증서, 페이지 메타데이터, `robots.txt`, `sitemap.xml`을 요청 한 번으로 확인합니다.
- **최신 데이터.** 운영 중인 사이트는 매달 배포되는 데이터베이스를 스스로 반영합니다.
- **그 위에 개발할 수 있는 API.** 안정적인 오류 코드, 요청 제한 헤더, OpenAPI 문서를 제공합니다.

<a id="quick-start"></a>
## 빠른 시작

[Node.js 24](https://nodejs.org/)가 필요합니다.

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

<http://localhost:3001>을 여세요. 처음 실행할 때 위치 데이터베이스를 내려받으며, 압축을 풀면 약 135 MB입니다. 별도 설정은 필요 없습니다.

<a id="what-it-reports"></a>
## 제공 정보

| 입력 | 결과 |
| --- | --- |
| 입력 없음 | 본인의 주소와 그 위치, 통신 사업자, 기기, 연결, 위험 신호 |
| IPv4 또는 IPv6 주소 | 국가, 지역, 도시, 좌표, 시간대, 통신 사업자, ASN |
| 도메인 또는 URL | 서버 위치, DNS 레코드, 리디렉션, HTTP 상태와 헤더, TLS 인증서, 페이지 메타데이터, 통과하거나 실패한 검사 목록 |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="IP 주소는 위치 및 네트워크 조회를 거칩니다. 웹사이트는 DNS, HTTP, TLS, 페이지 검사를 거치며, 서버 주소도 같은 위치 조회를 받습니다. 두 경로 모두 하나의 응답으로 모여 페이지와 JSON으로 제공됩니다." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="상태, 연결, 호스트, 검사 결과가 표시된 웹사이트 조회" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="검사 항목을 펼친 웹사이트 조회 상세 화면" width="49%">
</p>

<a id="api"></a>
## API

| 엔드포인트 | 반환 내용 |
| --- | --- |
| `GET /api/lookup` | 요청을 보낸 주소 |
| `GET /api/lookup?target={target}` | IP 주소, 도메인 또는 URL. 유형은 자동으로 판별합니다 |
| `GET /api/lookup/{target}` | 대상을 경로에 넣은 같은 조회 |
| `GET /api/swagger` | OpenAPI 문서 |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// 일부 생략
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

모든 조회 응답에는 `status`, `requestId`, `timestamp`, `rateLimit`이 포함됩니다. 웹사이트 조회에는 `website` 객체가 추가됩니다. 매개변수, 필드, 응답은 [API 레퍼런스](https://ip.aliyilmaz.co/docs)에 설명되어 있습니다.

<a id="errors"></a>
### 오류

조회에 실패하면 `"status": "error"`, 읽을 수 있는 `error` 메시지, 안정적인 `details.code`가 반환됩니다.

| HTTP | `details.code` | 의미 |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | 주소는 유효하지만 위치가 없습니다(예: 사설 주소) |
| 400 | `INVALID_TARGET`, `INVALID_IP` | 대상이 IP 주소, 도메인, URL이 아닙니다 |
| 400 | `TARGET_NOT_ALLOWED` | 웹사이트가 사설 주소나 예약된 주소를 가리킵니다 |
| 429 | `RATE_LIMITED` | 요청이 너무 많습니다. `Retry-After`에 표시된 초만큼 기다리세요 |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | 웹사이트를 확인할 수 없습니다 |
| 500 | `LOOKUP_FAILED` | 예기치 않은 오류 |

<a id="rate-limits"></a>
### 요청 제한

제한은 방문자별, 분 단위로 적용됩니다. 명령줄 클라이언트와 봇에는 이 값의 약 40%가 적용됩니다.

| 요청 | 제한 | 같은 대상 재조회 |
| --- | --- | --- |
| 본인의 주소 | 20 | – |
| IP 주소 | 12 | 6 |
| 웹사이트 | 6 | 3 |
| OpenAPI 문서 | 30 | – |

응답의 `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`에서 현재 상태를 확인할 수 있습니다. 카운터는 각 서버 인스턴스의 메모리에 저장됩니다.

<a id="configuration"></a>
## 설정

모든 설정은 선택 사항입니다. 값을 바꾸려면 예시 파일을 복사해 수정하세요.

```bash
cp .env.example .env.local
```

| 변수 | 기본값 | 용도 |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | OpenAPI 문서에 표시되는 공개 주소. Vercel에서는 자동으로 감지합니다 |
| `SUPPORT_EMAIL` | `support@example.com` | OpenAPI 문서에 표시되는 연락처 주소 |
| `TRUST_PROXY_HEADERS` | `false` | 프록시 헤더에서 방문자 주소를 읽습니다. 직접 관리하는 프록시 뒤에서만 켜세요. Vercel에서는 필요하지 않습니다 |
| `GEOIP_DATA_PATH` | `data/` | 두 `.mmdb` 파일이 있는 폴더 |
| `ALLOW_INSECURE_IP_API` | `false` | 모바일, 프록시, 호스팅 신호를 `ip-api.com`에 조회합니다. 주소가 암호화되지 않은 HTTP로 전송됩니다. 끄면 해당 필드는 `null`입니다 |
| `WEBSITE_TARGET_ALLOWLIST` | 설정 안 됨 | 사설 주소로 해석되어도 허용할 호스트 이름(쉼표로 구분) |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | 설정 안 됨 | 대상이 있는 조회를 [Turso](https://turso.tech) 데이터베이스에 저장합니다 |
| `TURSO_LOGGING_ENABLED` | 둘 다 설정하면 켜짐 | `false`로 설정하면 저장을 중단합니다 |

제한 시간과 요청 제한 값도 [`.env.example`](../../.env.example)에 있습니다.

<a id="location-data"></a>
## 위치 데이터

도시 및 네트워크 데이터베이스는 매달 새 버전을 배포하는 [DB-IP Lite](https://db-ip.com/db/lite.php)에서 가져옵니다. `data/`에 최신 버전이 없으면 `npm run dev`, `npm test`, `npm run build`가 내려받습니다. 배포본은 빌드할 때의 버전을 유지하며, 그 날짜는 `location.lastUpdated`에 표시됩니다.

운영 중인 사이트는 스스로 최신 상태를 유지합니다. 매달 처음 열흘 동안 [예약된 워크플로](../../.github/workflows/refresh-geo-data.yml)가 새 버전을 확인하고, 사이트를 다시 빌드한 뒤 새 데이터가 제공되는지 확인합니다.

무료 IP 데이터는 근삿값입니다. 국가와 통신 사업자는 대체로 정확하지만, 도시는 인접한 도시로 나올 수 있습니다.

<a id="privacy-and-safety"></a>
## 개인정보 보호와 보안

- 웹사이트 검사는 사설, 루프백, 링크 로컬 및 기타 예약된 주소를 거부하며, 리디렉션마다 다시 확인합니다.
- 조회 내용은 Turso를 설정한 경우에만 저장됩니다. 저장되는 행에는 대상, 응답, user agent가 담기며 방문자의 IP 주소는 절대 저장하지 않습니다. 대상이 없는 조회는 저장하지 않습니다.
- 요청 제한은 IP 주소별로 메모리에서 계산합니다. 주소를 알 수 없으면 브라우저 헤더에서 만든 ID를 담은 `geoip_rlid` 쿠키를 사용합니다.
- 분석 도구나 광고는 없습니다. 지도 이미지는 OpenStreetMap에서 불러옵니다.

<a id="deployment"></a>
## 배포

Vercel에서는 저장소를 가져와 배포하면 되며, 기본값으로 동작합니다. 다른 호스트에서는 다음과 같이 합니다.

```bash
npm ci
npm run build
npm start
```

앱은 3001 포트에서 대기합니다. `PUBLIC_APP_URL`을 설정하고, 자체 리버스 프록시 뒤에서 실행한다면 `TRUST_PROXY_HEADERS=true`도 설정하세요. 데이터베이스가 없으면 빌드가 중단되므로 깨진 버전이 배포되지 않습니다.

<a id="development"></a>
## 개발

| 명령어 | 용도 |
| --- | --- |
| `npm run dev` | 3001 포트의 개발 서버 |
| `npm run dev:clean` | 이전 빌드 결과물을 지운 뒤 같은 작업 실행 |
| `npm test` | 테스트 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript 검사 |
| `npm run build` | 프로덕션 빌드 |
| `npm run update-geo` | 최신 데이터베이스를 내려받습니다. 다시 받으려면 `-- --force`를 붙이세요 |

```text
app/          페이지, 스타일, API 라우트
components/   결과 화면, 지도, 헤더와 푸터, API 레퍼런스
lib/          조회, 웹사이트 검사, 요청 제한, 설정
scripts/      데이터베이스 다운로드, 빌드 검사, 개발 보조 도구
tests/        라우트, 조회, 보안, 페이지 내용 테스트
```

개발 서버가 chunk 누락이나 `MODULE_NOT_FOUND` 오류로 실패하면, 서버를 중지하고 `npm run dev:clean`을 실행하세요.

<a id="contributing"></a>
## 기여하기

버그 제보와 pull request를 환영합니다. pull request를 열기 전에 `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`를 실행하세요. CI는 lint, 테스트, 빌드, 의존성 감사를 실행합니다.

<a id="license"></a>
## 라이선스

코드는 [MIT 라이선스](../../LICENSE)로 배포됩니다. IP 위치 및 네트워크 데이터는 [DB-IP](https://db-ip.com)에서 제공하며 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 라이선스를 따릅니다. 지도 데이터는 [OpenStreetMap](https://www.openstreetmap.org/copyright) 기여자가 제공합니다.
