<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="GeoIP Service logosu" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Bir IP adresini ya da web sitesini sorgulayın; nerede olduğunu, kimin işlettiğini ve nasıl kurulduğunu görün.</b><br>
  Tek arama kutusu, tek JSON uç noktası, API anahtarı yok.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Canlı sitenin durumu"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="MIT lisansı"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <b>Türkçe</b> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Bu belge bir çeviridir; farklılık olması durumunda <a href="../../README.md">İngilizce README</a> esas alınır.</i></p>

<p align="center">
  <a href="#highlights">Öne çıkanlar</a> ·
  <a href="#quick-start">Hızlı başlangıç</a> ·
  <a href="#what-it-reports">Neleri gösterir</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Yapılandırma</a> ·
  <a href="#location-data">Konum verisi</a> ·
  <a href="#deployment">Yayına alma</a> ·
  <a href="#development">Geliştirme</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="Konumu, sağlayıcısı, yerel saati ve haritasıyla bir IP adresi" width="900">
</p>

<a id="highlights"></a>
## Öne çıkanlar

- **Tek arama kutusu.** IPv4 ya da IPv6 adresi, alan adı veya tam URL girin. Türünü kendisi anlar.
- **Önce cevap.** Sayfa adresi, yeri, sağlayıcıyı ve yerel saati gösterir. Ham JSON dahil geri kalan her şey kapalı satırlarda bekler.
- **Yerel veritabanları.** Konum ve ağ verisi sunucudaki dosyalardan okunur; bu yüzden adres varsayılan olarak başka bir sorgu servisine gönderilmez.
- **Web sitesi denetimi.** DNS kayıtları, yönlendirmeler, başlıklar, TLS sertifikası, sayfa bilgileri, `robots.txt` ve `sitemap.xml` tek istekte gelir.
- **Güncel veri.** Canlı site her ay çıkan yeni veritabanını kendiliğinden alır.
- **Üzerine geliştirme yapabileceğiniz bir API.** Değişmeyen hata kodları, istek sınırı başlıkları ve bir OpenAPI belgesi.

<a id="quick-start"></a>
## Hızlı başlangıç

[Node.js 24](https://nodejs.org/) gerekir.

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

<http://localhost:3001> adresini açın. İlk başlatmada konum veritabanları iner; açılmış halleri yaklaşık 135 MB'tır. Yapılandırma gerekmez.

<a id="what-it-reports"></a>
## Neleri gösterir

| Girdiğiniz | Aldığınız |
| --- | --- |
| Hiçbir şey | Kendi adresiniz; konumu, sağlayıcısı, cihaz, bağlantı ve risk işaretleriyle |
| Bir IPv4 ya da IPv6 adresi | Ülke, bölge, şehir, koordinatlar, saat dilimi, sağlayıcı ve ASN |
| Bir alan adı ya da URL | Sunucusunun konumu, DNS kayıtları, yönlendirmeler, HTTP durumu ve başlıkları, TLS sertifikası, sayfa bilgileri ve geçen, kalan denetimlerin listesi |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="IP adresi konum ve ağ sorgularından geçer. Web sitesi DNS, HTTP, TLS ve sayfa denetimlerinden geçer, sunucusunun adresi de aynı konum sorgusuna girer. İkisi de sayfada ve JSON olarak tek cevapta birleşir." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="Durumu, bağlantısı, barındırıcısı ve denetimleriyle bir web sitesi sorgusu" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Bir web sitesi sorgusunun ayrıntıları, denetimler açık" width="49%">
</p>

<a id="api"></a>
## API

| Uç nokta | Döndürdüğü |
| --- | --- |
| `GET /api/lookup` | İsteğin geldiği adres |
| `GET /api/lookup?target={target}` | Bir IP adresi, alan adı ya da URL; türü kendisi anlar |
| `GET /api/lookup/{target}` | Aynı sorgu, hedef yolun içinde |
| `GET /api/swagger` | OpenAPI belgesi |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Kısaltılmış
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

Her sorgu yanıtında `status`, `requestId`, `timestamp` ve `rateLimit` bulunur. Web sitesi sorgularına bir `website` nesnesi eklenir. Parametreleri, alanları ve yanıtları [API belgesi](https://ip.aliyilmaz.co/docs) anlatır.

<a id="errors"></a>
### Hatalar

Başarısız bir sorguda `"status": "error"`, okunabilir bir `error` metni ve değişmeyen bir `details.code` bulunur.

| HTTP | `details.code` | Anlamı |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | Adres geçerli ama konumu yok; örneğin özel bir adres |
| 400 | `INVALID_TARGET`, `INVALID_IP` | Hedef bir IP adresi, alan adı ya da URL değil |
| 400 | `TARGET_NOT_ALLOWED` | Web sitesi özel ya da ayrılmış bir adrese gidiyor |
| 429 | `RATE_LIMITED` | Çok fazla istek; `Retry-After` içindeki saniye kadar bekleyin |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Web sitesi denetlenemedi |
| 500 | `LOOKUP_FAILED` | Beklenmeyen bir hata |

<a id="rate-limits"></a>
### İstek sınırları

Sınırlar ziyaretçi başına ve dakikalıktır. Komut satırı istemcileri ve botlar bu değerlerin yaklaşık %40'ını alır.

| İstek | Sınır | Aynı hedef yeniden |
| --- | --- | --- |
| Kendi adresiniz | 20 | – |
| IP adresi | 12 | 6 |
| Web sitesi | 6 | 3 |
| OpenAPI belgesi | 30 | – |

Yanıtlar güncel durumu `X-RateLimit-Limit`, `X-RateLimit-Remaining` ve `X-RateLimit-Reset` başlıklarında bildirir. Sayaçlar her sunucu örneğinin belleğinde tutulur.

<a id="configuration"></a>
## Yapılandırma

Bütün ayarlar isteğe bağlıdır. Birini değiştirmek için örnek dosyayı kopyalayıp düzenleyin:

```bash
cp .env.example .env.local
```

| Değişken | Varsayılan | Ne işe yarar |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | OpenAPI belgesindeki genel adres; Vercel'de kendiliğinden bulunur |
| `SUPPORT_EMAIL` | `support@example.com` | OpenAPI belgesindeki iletişim adresi |
| `TRUST_PROXY_HEADERS` | `false` | Ziyaretçinin adresini vekil sunucu başlıklarından okur; yalnız sizin yönettiğiniz bir vekil sunucunun arkasında açın. Vercel'de gerekmez |
| `GEOIP_DATA_PATH` | `data/` | İki `.mmdb` dosyasının bulunduğu klasör |
| `ALLOW_INSECURE_IP_API` | `false` | Mobil, vekil sunucu ve barındırma işaretlerini `ip-api.com` servisine sorar. Adresi şifresiz HTTP ile gönderir; kapalıyken bu alanlar `null` olur |
| `WEBSITE_TARGET_ALLOWLIST` | ayarlı değil | Özel adreslere çözülmesine izin verilen, virgülle ayrılmış sunucu adları |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | ayarlı değil | Hedefli sorguları bir [Turso](https://turso.tech) veritabanında saklar |
| `TURSO_LOGGING_ENABLED` | ikisi de ayarlıysa açık | Saklamayı durdurmak için `false` yapın |

Zaman aşımları ve istek sınırları da [`.env.example`](../../.env.example) dosyasındadır.

<a id="location-data"></a>
## Konum verisi

Şehir ve ağ veritabanları, her ay yeni sürüm yayınlayan [DB-IP Lite](https://db-ip.com/db/lite.php) kaynağından gelir. `npm run dev`, `npm test` ve `npm run build`, en yeni sürüm eksikse onu `data/` klasörüne indirir. Yayındaki bir kurulum derlendiği sürümle kalır; tarihini `location.lastUpdated` gösterir.

Canlı site kendini güncel tutar. Her ayın ilk on gününde [zamanlanmış bir iş akışı](../../.github/workflows/refresh-geo-data.yml) yeni sürüm çıkmış mı diye bakar, siteyi yeniden derletir ve yeni verinin yayında olduğunu doğrular.

Ücretsiz IP verisi yaklaşıktır. Ülke ve sağlayıcı genellikle doğrudur; şehir komşu bir şehir çıkabilir.

<a id="privacy-and-safety"></a>
## Gizlilik ve güvenlik

- Web sitesi denetimleri özel, geri döngü, yerel bağlantı ve diğer ayrılmış adresleri reddeder; her yönlendirmeyi yeniden sınar.
- Sorgular yalnız Turso ayarlıysa saklanır. Saklanan satırda hedef, yanıt ve tarayıcı kimliği (user agent) bulunur, ziyaretçinin IP adresi asla bulunmaz. Hedefsiz sorgu saklanmaz.
- İstek sınırı IP adresine göre, bellekte sayılır. Adres bilinmiyorsa tarayıcı başlıklarından türetilen bir kimlik taşıyan `geoip_rlid` çerezi kullanılır.
- Analitik ya da reklam yoktur. Harita görüntüleri OpenStreetMap'ten yüklenir.

<a id="deployment"></a>
## Yayına alma

Vercel'de depoyu içe aktarıp yayınlayın; varsayılanlar yeterlidir. Başka bir sunucuda:

```bash
npm ci
npm run build
npm start
```

Uygulama 3001 numaralı portu dinler. `PUBLIC_APP_URL` değerini, kendi ters vekil sunucunuzun arkasında çalışıyorsa `TRUST_PROXY_HEADERS=true` değerini de ayarlayın. Veritabanları eksikse derleme durur; böylece bozuk bir sürüm yayına çıkmaz.

<a id="development"></a>
## Geliştirme

| Komut | Ne işe yarar |
| --- | --- |
| `npm run dev` | 3001 portunda geliştirme sunucusu |
| `npm run dev:clean` | Aynısı, eski derleme çıktısını temizledikten sonra |
| `npm test` | Testler |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript denetimi |
| `npm run build` | Üretim derlemesi |
| `npm run update-geo` | En yeni veritabanlarını indirir; yeniden indirmek için `-- --force` ekleyin |

```text
app/          Sayfalar, stiller ve API yolları
components/   Sonuç görünümü, harita, üst ve alt bölüm, API belgesi
lib/          Sorgular, web sitesi denetimleri, istek sınırları, yapılandırma
scripts/      Veritabanı indirme, derleme denetimleri, geliştirme yardımcıları
tests/        Yolların, sorguların, güvenliğin ve sayfa içeriğinin testleri
```

Geliştirme sunucusu eksik bir parça ya da `MODULE_NOT_FOUND` hatası verirse durdurup `npm run dev:clean` çalıştırın.

<a id="contributing"></a>
## Katkıda bulunma

Hata bildirimleri ve pull request'ler memnuniyetle karşılanır. Pull request açmadan önce `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` çalıştırın; CI lint, test, derleme ve bağımlılık denetimini çalıştırır.

<a id="license"></a>
## Lisans

Kod [MIT Lisansı](../../LICENSE) ile yayınlanır. IP konum ve ağ verisi [DB-IP](https://db-ip.com) kaynağındandır ve [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ile lisanslanmıştır. Harita verisi [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcılarına aittir.
