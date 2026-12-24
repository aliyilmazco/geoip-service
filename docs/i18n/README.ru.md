<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="Логотип GeoIP Service" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Введите IP-адрес или сайт и узнайте, где он находится, кто его обслуживает и как он настроен.</b><br>
  Одно поле поиска, одна конечная точка JSON, без ключа API.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Состояние работающего сайта"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="Лицензия MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <b>Русский</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Это перевод. При расхождениях ориентируйтесь на <a href="../../README.md">README на английском</a>.</i></p>

<p align="center">
  <a href="#highlights">Возможности</a> ·
  <a href="#quick-start">Быстрый старт</a> ·
  <a href="#what-it-reports">Что показывает сервис</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Настройка</a> ·
  <a href="#location-data">Данные о местоположении</a> ·
  <a href="#deployment">Развёртывание</a> ·
  <a href="#development">Разработка</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="IP-адрес с местоположением, провайдером, местным временем и картой" width="900">
</p>

<a id="highlights"></a>
## Возможности

- **Одно поле поиска.** Введите адрес IPv4 или IPv6, домен или полный URL. Тип определяется автоматически.
- **Сначала ответ.** На странице показаны адрес, место, провайдер и местное время. Всё остальное, включая исходный JSON, находится в свёрнутых строках.
- **Локальные базы данных.** Данные о местоположении и сети читаются из файлов на сервере, поэтому по умолчанию адрес не передаётся другому сервису.
- **Проверка сайтов.** DNS-записи, перенаправления, заголовки, TLS-сертификат, метаданные страницы, `robots.txt` и `sitemap.xml` за один запрос.
- **Актуальные данные.** Работающий сайт сам подхватывает каждый ежемесячный выпуск баз данных.
- **API, на котором можно строить.** Стабильные коды ошибок, заголовки ограничения частоты запросов и документ OpenAPI.

<a id="quick-start"></a>
## Быстрый старт

Вам понадобится [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Откройте <http://localhost:3001>. При первом запуске загружаются базы данных о местоположении, около 135 МБ в распакованном виде. Настройка не требуется.

<a id="what-it-reports"></a>
## Что показывает сервис

| Что вы вводите | Что вы получаете |
| --- | --- |
| Ничего | Ваш собственный адрес с местоположением, провайдером, устройством, соединением и признаками риска |
| Адрес IPv4 или IPv6 | Страна, регион, город, координаты, часовой пояс, провайдер и ASN |
| Домен или URL | Местоположение сервера, DNS-записи, перенаправления, статус и заголовки HTTP, TLS-сертификат, метаданные страницы и список пройденных и непройденных проверок |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="IP-адрес проходит поиск местоположения и сети. Сайт проходит проверки DNS, HTTP, TLS и страницы, а для адреса его сервера выполняется тот же поиск местоположения. Оба пути сходятся в один ответ: на странице и в виде JSON." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="Проверка сайта: статус, соединение, хост и результаты проверок" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Подробности проверки сайта с раскрытым списком проверок" width="49%">
</p>

<a id="api"></a>
## API

| Конечная точка | Что возвращает |
| --- | --- |
| `GET /api/lookup` | Адрес, с которого пришёл запрос |
| `GET /api/lookup?target={target}` | IP-адрес, домен или URL; тип определяется автоматически |
| `GET /api/lookup/{target}` | Тот же запрос с целью в пути |
| `GET /api/swagger` | Документ OpenAPI |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Сокращено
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

Каждый ответ содержит `status`, `requestId`, `timestamp` и `rateLimit`. При проверке сайта добавляется объект `website`. Параметры, поля и ответы описаны в [справочнике API](https://ip.aliyilmaz.co/docs).

<a id="errors"></a>
### Ошибки

Неудачный запрос содержит `"status": "error"`, понятное сообщение в `error` и стабильный код в `details.code`.

| HTTP | `details.code` | Значение |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | Адрес корректен, но не имеет местоположения, например частный адрес |
| 400 | `INVALID_TARGET`, `INVALID_IP` | Цель не является IP-адресом, доменом или URL |
| 400 | `TARGET_NOT_ALLOWED` | Сайт указывает на частный или зарезервированный адрес |
| 429 | `RATE_LIMITED` | Слишком много запросов; подождите столько секунд, сколько указано в `Retry-After` |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Не удалось проверить сайт |
| 500 | `LOOKUP_FAILED` | Непредвиденная ошибка |

<a id="rate-limits"></a>
### Ограничения частоты запросов

Ограничения действуют на каждого посетителя в минуту. Клиенты командной строки и боты получают около 40 % от этих значений.

| Запрос | Лимит | Повтор той же цели |
| --- | --- | --- |
| Ваш собственный адрес | 20 | – |
| IP-адрес | 12 | 6 |
| Сайт | 6 | 3 |
| Документ OpenAPI | 30 | – |

Текущее состояние передаётся в ответах в заголовках `X-RateLimit-Limit`, `X-RateLimit-Remaining` и `X-RateLimit-Reset`. Счётчики хранятся в памяти каждого экземпляра сервера.

<a id="configuration"></a>
## Настройка

Все параметры необязательны. Чтобы изменить какой-либо из них, скопируйте файл с примером и отредактируйте его:

```bash
cp .env.example .env.local
```

| Переменная | По умолчанию | Назначение |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Публичный адрес в документе OpenAPI; на Vercel определяется автоматически |
| `SUPPORT_EMAIL` | `support@example.com` | Контактный адрес в документе OpenAPI |
| `TRUST_PROXY_HEADERS` | `false` | Брать адрес посетителя из заголовков прокси; включайте только за прокси, который вы контролируете. На Vercel это не нужно |
| `GEOIP_DATA_PATH` | `data/` | Папка с двумя файлами `.mmdb` |
| `ALLOW_INSECURE_IP_API` | `false` | Запрашивать у `ip-api.com` признаки мобильной сети, прокси и хостинга. Адрес отправляется по незашифрованному HTTP; без этой настройки поля равны `null` |
| `WEBSITE_TARGET_ALLOWLIST` | не задана | Имена хостов через запятую, которым разрешено указывать на частные адреса |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | не заданы | Сохранять запросы с указанной целью в базе данных [Turso](https://turso.tech) |
| `TURSO_LOGGING_ENABLED` | включено, если заданы обе | Установите `false`, чтобы отключить сохранение |

В [`.env.example`](../../.env.example) также перечислены тайм-ауты и ограничения частоты запросов.

<a id="location-data"></a>
## Данные о местоположении

Базы городов и сетей берутся из [DB-IP Lite](https://db-ip.com/db/lite.php), где новый выпуск появляется каждый месяц. `npm run dev`, `npm test` и `npm run build` загружают самый свежий в `data/`, если его там нет. Развёрнутое приложение сохраняет тот выпуск, с которым было собрано, а его дату показывает `location.lastUpdated`.

Работающий сайт обновляется сам. В первые десять дней каждого месяца [запланированный workflow](../../.github/workflows/refresh-geo-data.yml) проверяет, вышел ли новый выпуск, пересобирает сайт и убеждается, что отдаются новые данные.

Бесплатные данные по IP приблизительны. Страна и провайдер обычно верны; город может оказаться соседним.

<a id="privacy-and-safety"></a>
## Конфиденциальность и безопасность

- При проверке сайтов отклоняются частные, loopback, link-local и другие зарезервированные адреса, а каждое перенаправление проверяется заново.
- Запросы сохраняются только при настроенном Turso. Сохранённая строка содержит цель, ответ и user agent, но никогда не IP-адрес посетителя. Запрос без цели не сохраняется.
- Ограничение частоты запросов считается по IP-адресу, в памяти. Если адрес неизвестен, используется cookie `geoip_rlid` с идентификатором, полученным из заголовков браузера.
- Аналитики и рекламы нет. Карта загружает изображения из OpenStreetMap.

<a id="deployment"></a>
## Развёртывание

На Vercel импортируйте репозиторий и разверните его; значения по умолчанию подходят. На другом хостинге:

```bash
npm ci
npm run build
npm start
```

Приложение слушает порт 3001. Задайте `PUBLIC_APP_URL`, а также `TRUST_PROXY_HEADERS=true`, если оно работает за вашим обратным прокси. Сборка останавливается, если баз данных нет, поэтому нерабочая версия не будет опубликована.

<a id="development"></a>
## Разработка

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Сервер разработки на порту 3001 |
| `npm run dev:clean` | То же самое после удаления старых результатов сборки |
| `npm test` | Тесты |
| `npm run lint` | ESLint |
| `npm run typecheck` | Проверка TypeScript |
| `npm run build` | Продакшен-сборка |
| `npm run update-geo` | Загрузить самые новые базы данных; чтобы скачать заново, добавьте `-- --force` |

```text
app/          Страницы, стили и маршруты API
components/   Отображение результатов, карта, шапка и подвал, справочник API
lib/          Запросы, проверки сайтов, ограничения частоты, настройки
scripts/      Загрузка баз данных, проверки сборки, вспомогательные инструменты разработки
tests/        Тесты маршрутов, запросов, безопасности и содержимого страниц
```

Если сервер разработки падает из-за отсутствующего чанка или с ошибкой `MODULE_NOT_FOUND`, остановите его и выполните `npm run dev:clean`.

<a id="contributing"></a>
## Участие в разработке

Сообщения об ошибках и pull request'ы приветствуются. Прежде чем открыть pull request, выполните `npm run lint`, `npm run typecheck`, `npm test` и `npm run build`; CI запускает линтер, тесты, сборку и аудит зависимостей.

<a id="license"></a>
## Лицензия

Код распространяется по [лицензии MIT](../../LICENSE). Данные о местоположении IP и сетях предоставлены [DB-IP](https://db-ip.com) по лицензии [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Картографические данные принадлежат участникам [OpenStreetMap](https://www.openstreetmap.org/copyright).
