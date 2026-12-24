<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="GeoIP Service 标志" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>查询一个 IP 地址或网站，了解它位于哪里、由谁运营、如何配置。</b><br>
  一个搜索框，一个 JSON 接口，无需 API 密钥。
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="线上站点状态"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT 许可证"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <b>简体中文</b> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>本文为译文。如与<a href="../../README.md">英文 README</a>内容不一致，以英文版为准。</i></p>

<p align="center">
  <a href="#highlights">主要特性</a> ·
  <a href="#quick-start">快速开始</a> ·
  <a href="#what-it-reports">查询结果</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">配置</a> ·
  <a href="#location-data">位置数据</a> ·
  <a href="#deployment">部署</a> ·
  <a href="#development">开发</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="一个 IP 地址及其位置、服务提供商、当地时间和地图" width="900">
</p>

<a id="highlights"></a>
## 主要特性

- **只需一个搜索框。** 输入 IPv4 或 IPv6 地址、域名或完整 URL，类型会自动识别。
- **答案优先。** 页面直接显示地址、地点、服务提供商和当地时间。其他内容（包括原始 JSON）都收在折叠行中。
- **本地数据库。** 位置和网络数据从服务器上的文件读取，因此默认情况下不会把地址发送给其他查询服务。
- **网站检查。** 一次请求即可获得 DNS 记录、重定向、响应头、TLS 证书、页面元数据、`robots.txt` 和 `sitemap.xml`。
- **数据保持最新。** 线上站点会自动采用每月发布的新数据库。
- **可供二次开发的 API。** 稳定的错误代码、速率限制响应头和一份 OpenAPI 文档。

<a id="quick-start"></a>
## 快速开始

需要 [Node.js 24](https://nodejs.org/)。

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

打开 <http://localhost:3001>。首次启动会下载位置数据库，解压后约 135 MB。无需任何配置。

<a id="what-it-reports"></a>
## 查询结果

| 输入内容 | 返回内容 |
| --- | --- |
| 不输入 | 你自己的地址，以及其位置、服务提供商、设备、连接和风险信号 |
| IPv4 或 IPv6 地址 | 国家、地区、城市、坐标、时区、服务提供商和 ASN |
| 域名或 URL | 服务器位置、DNS 记录、重定向、HTTP 状态和响应头、TLS 证书、页面元数据，以及通过和未通过的检查列表 |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="IP 地址经过位置和网络查询。网站经过 DNS、HTTP、TLS 和页面检查，其服务器地址也会做同样的位置查询。两条路径最终汇成一个结果，同时以页面和 JSON 形式呈现。" width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="网站查询结果，包含状态、连接、主机和检查项" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="网站查询详情，检查项已展开" width="49%">
</p>

<a id="api"></a>
## API

| 接口 | 返回内容 |
| --- | --- |
| `GET /api/lookup` | 发起请求的地址 |
| `GET /api/lookup?target={target}` | IP 地址、域名或 URL；类型自动识别 |
| `GET /api/lookup/{target}` | 同样的查询，目标写在路径中 |
| `GET /api/swagger` | OpenAPI 文档 |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// 节选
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

每个查询响应都包含 `status`、`requestId`、`timestamp` 和 `rateLimit`。网站查询还会附带一个 `website` 对象。参数、字段和响应的说明见 [API 参考](https://ip.aliyilmaz.co/docs)。

<a id="errors"></a>
### 错误

查询失败时返回 `"status": "error"`、可读的 `error` 信息和稳定的 `details.code`。

| HTTP | `details.code` | 含义 |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | 地址有效但没有位置信息，例如私有地址 |
| 400 | `INVALID_TARGET`, `INVALID_IP` | 目标不是 IP 地址、域名或 URL |
| 400 | `TARGET_NOT_ALLOWED` | 网站指向私有地址或保留地址 |
| 429 | `RATE_LIMITED` | 请求过多；请等待 `Retry-After` 给出的秒数 |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | 无法检查该网站 |
| 500 | `LOOKUP_FAILED` | 意外错误 |

<a id="rate-limits"></a>
### 速率限制

限制按访问者和分钟计算。命令行客户端和机器人的额度约为下列数值的 40%。

| 请求类型 | 上限 | 重复查询同一目标 |
| --- | --- | --- |
| 你自己的地址 | 20 | – |
| IP 地址 | 12 | 6 |
| 网站 | 6 | 3 |
| OpenAPI 文档 | 30 | – |

响应通过 `X-RateLimit-Limit`、`X-RateLimit-Remaining` 和 `X-RateLimit-Reset` 报告当前状态。计数器保存在每个服务器实例的内存中。

<a id="configuration"></a>
## 配置

所有设置都是可选的。如需修改，请复制示例文件后编辑：

```bash
cp .env.example .env.local
```

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | OpenAPI 文档中的公开地址；在 Vercel 上自动检测 |
| `SUPPORT_EMAIL` | `support@example.com` | OpenAPI 文档中的联系地址 |
| `TRUST_PROXY_HEADERS` | `false` | 从代理请求头读取访问者地址；仅当应用位于你自己控制的代理之后时开启。Vercel 不需要此项 |
| `GEOIP_DATA_PATH` | `data/` | 存放两个 `.mmdb` 文件的目录 |
| `ALLOW_INSECURE_IP_API` | `false` | 向 `ip-api.com` 查询移动网络、代理和托管信号。地址会通过明文 HTTP 发送；未开启时这些字段为 `null` |
| `WEBSITE_TARGET_ALLOWLIST` | 未设置 | 允许解析到私有地址的主机名，用逗号分隔 |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | 未设置 | 将带目标的查询存入 [Turso](https://turso.tech) 数据库 |
| `TURSO_LOGGING_ENABLED` | 两者都设置时开启 | 设为 `false` 可停止存储 |

超时时间和速率限制也列在 [`.env.example`](../../.env.example) 中。

<a id="location-data"></a>
## 位置数据

城市和网络数据库来自 [DB-IP Lite](https://db-ip.com/db/lite.php)，它每月发布一个新版本。当 `data/` 中没有最新版本时，`npm run dev`、`npm test` 和 `npm run build` 会自动下载。已部署的应用沿用构建时的版本，其日期见 `location.lastUpdated`。

线上站点会自行保持更新。每月前十天，[一个定时工作流](../../.github/workflows/refresh-geo-data.yml)会检查是否有新版本、重新构建站点，并确认新数据已经生效。

免费的 IP 数据只是近似值。国家和服务提供商通常是准确的；城市可能是邻近的城市。

<a id="privacy-and-safety"></a>
## 隐私与安全

- 网站检查会拒绝私有、环回、链路本地及其他保留地址，并对每次重定向重新检查。
- 只有配置了 Turso 时才会存储查询。存储的记录包含目标、响应和 user agent，绝不包含访问者的 IP 地址。不带目标的查询不会被存储。
- 速率限制按 IP 地址在内存中计数。当地址未知时，使用 `geoip_rlid` Cookie，其中的 ID 由浏览器请求头推导得出。
- 没有任何统计分析或广告。地图图片从 OpenStreetMap 加载。

<a id="deployment"></a>
## 部署

在 Vercel 上导入仓库并部署即可，默认设置可直接使用。在其他主机上：

```bash
npm ci
npm run build
npm start
```

应用监听 3001 端口。请设置 `PUBLIC_APP_URL`；如果应用运行在你自己的反向代理之后，还需设置 `TRUST_PROXY_HEADERS=true`。缺少数据库时构建会中止，避免有问题的版本上线。

<a id="development"></a>
## 开发

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 在 3001 端口启动开发服务器 |
| `npm run dev:clean` | 同上，但先清除旧的构建输出 |
| `npm test` | 测试 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript 检查 |
| `npm run build` | 生产构建 |
| `npm run update-geo` | 下载最新的数据库；加上 `-- --force` 可重新下载 |

```text
app/          页面、样式和 API 路由
components/   结果视图、地图、页眉和页脚、API 参考
lib/          查询、网站检查、速率限制、配置
scripts/      数据库下载、构建检查、开发辅助脚本
tests/        针对路由、查询、安全和页面内容的测试
```

如果开发服务器因缺少 chunk 或出现 `MODULE_NOT_FOUND` 而失败，请停止它并运行 `npm run dev:clean`。

<a id="contributing"></a>
## 参与贡献

欢迎提交错误报告和 pull request。提交 pull request 之前，请运行 `npm run lint`、`npm run typecheck`、`npm test` 和 `npm run build`；CI 会执行 lint、测试、构建和依赖审计。

<a id="license"></a>
## 许可证

代码基于 [MIT 许可证](../../LICENSE)发布。IP 位置和网络数据来自 [DB-IP](https://db-ip.com)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。地图数据来自 [OpenStreetMap](https://www.openstreetmap.org/copyright) 贡献者。
