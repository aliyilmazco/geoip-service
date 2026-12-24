<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="GeoIP Service のロゴ" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>IP アドレスや Web サイトを調べて、どこにあり、誰が運営し、どのように構成されているかを確認できます。</b><br>
  検索ボックスは 1 つ、JSON エンドポイントも 1 つ、API キーは不要です。
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="公開サイトの稼働状況"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT ライセンス"></a>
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
  <b>日本語</b> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>この文書は翻訳版です。<a href="../../README.md">英語版の README</a> と内容が異なる場合は、英語版が正となります。</i></p>

<p align="center">
  <a href="#highlights">主な特長</a> ·
  <a href="#quick-start">クイックスタート</a> ·
  <a href="#what-it-reports">表示される情報</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">設定</a> ·
  <a href="#location-data">位置データ</a> ·
  <a href="#deployment">デプロイ</a> ·
  <a href="#development">開発</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="IP アドレスとその所在地、プロバイダー、現地時刻、地図" width="900">
</p>

<a id="highlights"></a>
## 主な特長

- **検索ボックスは 1 つ。** IPv4 または IPv6 アドレス、ドメイン、完全な URL を入力してください。種類は自動で判別します。
- **まず答えを表示。** ページにはアドレス、場所、プロバイダー、現地時刻が表示されます。生の JSON を含むその他の情報は、折りたたまれた行に収まっています。
- **ローカルデータベース。** 位置とネットワークのデータはサーバー上のファイルから読み込むため、既定ではアドレスを他の検索サービスに送信しません。
- **Web サイトのチェック。** DNS レコード、リダイレクト、ヘッダー、TLS 証明書、ページのメタデータ、`robots.txt`、`sitemap.xml` を 1 回のリクエストで取得します。
- **最新のデータ。** 公開サイトは、毎月リリースされるデータベースを自動で取り込みます。
- **開発の土台にできる API。** 安定したエラーコード、レート制限ヘッダー、OpenAPI ドキュメントを備えています。

<a id="quick-start"></a>
## クイックスタート

[Node.js 24](https://nodejs.org/) が必要です。

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

<http://localhost:3001> を開きます。初回起動時に位置データベースをダウンロードします（展開後で約 135 MB）。設定は不要です。

<a id="what-it-reports"></a>
## 表示される情報

| 入力 | 結果 |
| --- | --- |
| 何も入力しない | ご自身のアドレスと、その所在地、プロバイダー、端末、接続、リスクの兆候 |
| IPv4 または IPv6 アドレス | 国、地域、都市、座標、タイムゾーン、プロバイダー、ASN |
| ドメインまたは URL | サーバーの所在地、DNS レコード、リダイレクト、HTTP ステータスとヘッダー、TLS 証明書、ページのメタデータ、合格と不合格のチェック一覧 |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="IP アドレスは位置とネットワークの検索を通ります。Web サイトは DNS、HTTP、TLS、ページのチェックを通り、そのサーバーのアドレスにも同じ位置検索が行われます。どちらも 1 つの回答にまとまり、ページと JSON の両方で返されます。" width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="ステータス、接続、ホスト、チェック結果が表示された Web サイトの検索" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="チェック項目を開いた状態の Web サイト検索の詳細" width="49%">
</p>

<a id="api"></a>
## API

| エンドポイント | 返す内容 |
| --- | --- |
| `GET /api/lookup` | リクエスト元のアドレス |
| `GET /api/lookup?target={target}` | IP アドレス、ドメイン、URL。種類は自動で判別します |
| `GET /api/lookup/{target}` | 同じ検索で、対象をパスに指定します |
| `GET /api/swagger` | OpenAPI ドキュメント |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// 一部省略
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

すべての検索レスポンスには `status`、`requestId`、`timestamp`、`rateLimit` が含まれます。Web サイトの検索では `website` オブジェクトが追加されます。パラメーター、フィールド、レスポンスは [API リファレンス](https://ip.aliyilmaz.co/docs)で説明しています。

<a id="errors"></a>
### エラー

検索に失敗すると、`"status": "error"`、読んで分かる `error`、安定した `details.code` が返されます。

| HTTP | `details.code` | 意味 |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | アドレスは有効ですが位置情報がありません（プライベートアドレスなど） |
| 400 | `INVALID_TARGET`, `INVALID_IP` | 対象が IP アドレス、ドメイン、URL のいずれでもありません |
| 400 | `TARGET_NOT_ALLOWED` | Web サイトがプライベートアドレスまたは予約済みアドレスを指しています |
| 429 | `RATE_LIMITED` | リクエストが多すぎます。`Retry-After` の秒数だけお待ちください |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Web サイトを確認できませんでした |
| 500 | `LOOKUP_FAILED` | 予期しないエラー |

<a id="rate-limits"></a>
### レート制限

制限は訪問者ごと、1 分ごとに適用されます。コマンドラインクライアントとボットの上限は、以下の値の約 40% です。

| リクエスト | 上限 | 同じ対象の再検索 |
| --- | --- | --- |
| ご自身のアドレス | 20 | – |
| IP アドレス | 12 | 6 |
| Web サイト | 6 | 3 |
| OpenAPI ドキュメント | 30 | – |

現在の状態はレスポンスの `X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset` で確認できます。カウンターは各サーバーインスタンスのメモリに保持されます。

<a id="configuration"></a>
## 設定

すべての設定は任意です。変更するには、サンプルファイルをコピーして編集してください。

```bash
cp .env.example .env.local
```

| 変数 | 既定値 | 用途 |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | OpenAPI ドキュメントに記載する公開アドレス。Vercel では自動検出されます |
| `SUPPORT_EMAIL` | `support@example.com` | OpenAPI ドキュメントに記載する連絡先アドレス |
| `TRUST_PROXY_HEADERS` | `false` | 訪問者のアドレスをプロキシヘッダーから読み取ります。ご自身で管理するプロキシの背後でのみ有効にしてください。Vercel では不要です |
| `GEOIP_DATA_PATH` | `data/` | 2 つの `.mmdb` ファイルを置くフォルダー |
| `ALLOW_INSECURE_IP_API` | `false` | モバイル、プロキシ、ホスティングの兆候を `ip-api.com` に問い合わせます。アドレスは暗号化されていない HTTP で送信されます。無効の場合、これらのフィールドは `null` です |
| `WEBSITE_TARGET_ALLOWLIST` | 未設定 | プライベートアドレスへの名前解決を許可するホスト名（カンマ区切り） |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | 未設定 | 対象を指定した検索を [Turso](https://turso.tech) データベースに保存します |
| `TURSO_LOGGING_ENABLED` | 両方が設定されていれば有効 | `false` にすると保存を停止します |

タイムアウトとレート制限の一覧も [`.env.example`](../../.env.example) にあります。

<a id="location-data"></a>
## 位置データ

都市とネットワークのデータベースは、毎月新版を公開する [DB-IP Lite](https://db-ip.com/db/lite.php) から取得しています。`npm run dev`、`npm test`、`npm run build` は、最新版が `data/` にない場合にダウンロードします。デプロイ済みの環境はビルド時の版を使い続け、その日付は `location.lastUpdated` に表示されます。

公開サイトは自動で最新の状態を保ちます。毎月最初の 10 日間、[スケジュール実行のワークフロー](../../.github/workflows/refresh-geo-data.yml)が新版を確認し、サイトを再ビルドして、新しいデータが配信されていることを確かめます。

無料の IP データはおおよその値です。国とプロバイダーはたいてい正確ですが、都市は隣の都市になることがあります。

<a id="privacy-and-safety"></a>
## プライバシーと安全性

- Web サイトのチェックでは、プライベート、ループバック、リンクローカルなどの予約済みアドレスを拒否し、リダイレクトのたびに再検査します。
- 検索が保存されるのは Turso を設定した場合だけです。保存される行には対象、レスポンス、user agent が含まれ、訪問者の IP アドレスは含まれません。対象を指定しない検索は保存されません。
- レート制限は IP アドレスごとにメモリ上で数えます。アドレスが分からない場合は、ブラウザーのヘッダーから生成した ID を持つ `geoip_rlid` Cookie を使います。
- アクセス解析も広告もありません。地図の画像は OpenStreetMap から読み込みます。

<a id="deployment"></a>
## デプロイ

Vercel では、リポジトリをインポートしてデプロイするだけです。既定値のまま動作します。他のホストの場合は次のとおりです。

```bash
npm ci
npm run build
npm start
```

アプリはポート 3001 で待ち受けます。`PUBLIC_APP_URL` を設定し、ご自身のリバースプロキシの背後で動かす場合は `TRUST_PROXY_HEADERS=true` も設定してください。データベースがないとビルドが停止するため、壊れた状態のまま公開されることはありません。

<a id="development"></a>
## 開発

| コマンド | 用途 |
| --- | --- |
| `npm run dev` | ポート 3001 の開発サーバー |
| `npm run dev:clean` | 同上。先に古いビルド出力を削除します |
| `npm test` | テスト |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript の型チェック |
| `npm run build` | 本番ビルド |
| `npm run update-geo` | 最新のデータベースをダウンロードします。再取得するには `-- --force` を付けます |

```text
app/          ページ、スタイル、API ルート
components/   結果表示、地図、ヘッダーとフッター、API リファレンス
lib/          検索、Web サイトのチェック、レート制限、設定
scripts/      データベースのダウンロード、ビルドの検査、開発用ヘルパー
tests/        ルート、検索、セキュリティ、ページ内容のテスト
```

開発サーバーが chunk の不足や `MODULE_NOT_FOUND` で失敗する場合は、停止してから `npm run dev:clean` を実行してください。

<a id="contributing"></a>
## コントリビュート

バグ報告と pull request を歓迎します。pull request を作成する前に、`npm run lint`、`npm run typecheck`、`npm test`、`npm run build` を実行してください。CI では lint、テスト、ビルド、依存関係の監査を実行します。

<a id="license"></a>
## ライセンス

コードは [MIT License](../../LICENSE) で公開しています。IP の位置とネットワークのデータは [DB-IP](https://db-ip.com) が提供し、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) でライセンスされています。地図データは [OpenStreetMap](https://www.openstreetmap.org/copyright) の協力者によるものです。
