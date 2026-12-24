<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="Logotipo de GeoIP Service" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Consulta una dirección IP o un sitio web y descubre dónde está, quién lo opera y cómo está configurado.</b><br>
  Un solo cuadro de búsqueda, un solo endpoint JSON, sin clave de API.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Estado del sitio en producción"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="Licencia MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <b>Español</b> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Esta es una traducción. Si hay diferencias, la referencia es el <a href="../../README.md">README en inglés</a>.</i></p>

<p align="center">
  <a href="#highlights">Características principales</a> ·
  <a href="#quick-start">Inicio rápido</a> ·
  <a href="#what-it-reports">Qué muestra</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Configuración</a> ·
  <a href="#location-data">Datos de ubicación</a> ·
  <a href="#deployment">Despliegue</a> ·
  <a href="#development">Desarrollo</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="Una dirección IP con su ubicación, proveedor, hora local y mapa" width="900">
</p>

<a id="highlights"></a>
## Características principales

- **Un solo cuadro de búsqueda.** Introduce una dirección IPv4 o IPv6, un dominio o una URL completa. El tipo se detecta automáticamente.
- **Primero la respuesta.** La página muestra la dirección, el lugar, el proveedor y la hora local. Todo lo demás, incluido el JSON sin procesar, queda en filas plegadas.
- **Bases de datos locales.** Los datos de ubicación y de red se leen de archivos en el servidor, así que, por defecto, la dirección no se envía a otro servicio de consulta.
- **Comprobaciones de sitios web.** Registros DNS, redirecciones, cabeceras, certificado TLS, metadatos de la página, `robots.txt` y `sitemap.xml` en una sola petición.
- **Datos actualizados.** El sitio en producción incorpora por sí solo cada publicación mensual de las bases de datos.
- **Una API sobre la que construir.** Códigos de error estables, cabeceras de límite de peticiones y un documento OpenAPI.

<a id="quick-start"></a>
## Inicio rápido

Necesitas [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Abre <http://localhost:3001>. En el primer arranque se descargan las bases de datos de ubicación, unos 135 MB una vez descomprimidas. No hace falta configurar nada.

<a id="what-it-reports"></a>
## Qué muestra

| Introduces | Obtienes |
| --- | --- |
| Nada | Tu propia dirección, con su ubicación, proveedor, dispositivo, conexión e indicadores de riesgo |
| Una dirección IPv4 o IPv6 | País, región, ciudad, coordenadas, zona horaria, proveedor y ASN |
| Un dominio o una URL | La ubicación de su servidor, registros DNS, redirecciones, estado y cabeceras HTTP, certificado TLS, metadatos de la página y una lista de comprobaciones superadas y fallidas |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="Una dirección IP pasa por las consultas de ubicación y de red. Un sitio web pasa por las comprobaciones de DNS, HTTP, TLS y de la página, y la dirección de su servidor recibe la misma consulta de ubicación. Ambos caminos terminan en una sola respuesta, en la página y como JSON." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="Consulta de un sitio web con su estado, conexión, alojamiento y comprobaciones" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Detalles de la consulta de un sitio web, con las comprobaciones desplegadas" width="49%">
</p>

<a id="api"></a>
## API

| Endpoint | Devuelve |
| --- | --- |
| `GET /api/lookup` | La dirección de la que procede la petición |
| `GET /api/lookup?target={target}` | Una dirección IP, un dominio o una URL; el tipo se detecta automáticamente |
| `GET /api/lookup/{target}` | La misma consulta con el objetivo en la ruta |
| `GET /api/swagger` | El documento OpenAPI |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Abreviado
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

Toda respuesta de consulta incluye `status`, `requestId`, `timestamp` y `rateLimit`. Las consultas de sitios web añaden un objeto `website`. La [referencia de la API](https://ip.aliyilmaz.co/docs) describe los parámetros, campos y respuestas.

<a id="errors"></a>
### Errores

Una consulta fallida tiene `"status": "error"`, un mensaje legible en `error` y un código estable en `details.code`.

| HTTP | `details.code` | Significado |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | La dirección es válida pero no tiene ubicación, por ejemplo una privada |
| 400 | `INVALID_TARGET`, `INVALID_IP` | El objetivo no es una dirección IP, un dominio ni una URL |
| 400 | `TARGET_NOT_ALLOWED` | El sitio web apunta a una dirección privada o reservada |
| 429 | `RATE_LIMITED` | Demasiadas peticiones; espera los segundos indicados en `Retry-After` |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | No se pudo comprobar el sitio web |
| 500 | `LOOKUP_FAILED` | Un error inesperado |

<a id="rate-limits"></a>
### Límites de peticiones

Los límites se aplican por visitante y por minuto. Los clientes de línea de comandos y los bots reciben alrededor del 40 % de estos valores.

| Petición | Límite | Mismo objetivo de nuevo |
| --- | --- | --- |
| Tu propia dirección | 20 | – |
| Dirección IP | 12 | 6 |
| Sitio web | 6 | 3 |
| Documento OpenAPI | 30 | – |

Las respuestas informan del estado actual en `X-RateLimit-Limit`, `X-RateLimit-Remaining` y `X-RateLimit-Reset`. Los contadores residen en la memoria de cada instancia del servidor.

<a id="configuration"></a>
## Configuración

Todos los ajustes son opcionales. Para cambiar alguno, copia el archivo de ejemplo y edítalo:

```bash
cp .env.example .env.local
```

| Variable | Valor por defecto | Para qué sirve |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Dirección pública en el documento OpenAPI; en Vercel se detecta automáticamente |
| `SUPPORT_EMAIL` | `support@example.com` | Dirección de contacto en el documento OpenAPI |
| `TRUST_PROXY_HEADERS` | `false` | Lee la dirección del visitante de las cabeceras del proxy; actívalo solo detrás de un proxy que controles. Vercel no lo necesita |
| `GEOIP_DATA_PATH` | `data/` | Carpeta con los dos archivos `.mmdb` |
| `ALLOW_INSECURE_IP_API` | `false` | Consulta a `ip-api.com` los indicadores de red móvil, proxy y alojamiento. Envía la dirección por HTTP sin cifrar; si está desactivado, estos campos son `null` |
| `WEBSITE_TARGET_ALLOWLIST` | sin definir | Nombres de host, separados por comas, que pueden resolverse a direcciones privadas |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | sin definir | Guarda las consultas con objetivo en una base de datos [Turso](https://turso.tech) |
| `TURSO_LOGGING_ENABLED` | activado si ambas están definidas | Ponlo en `false` para dejar de guardar |

[`.env.example`](../../.env.example) también incluye los tiempos de espera y los límites de peticiones.

<a id="location-data"></a>
## Datos de ubicación

Las bases de datos de ciudades y redes proceden de [DB-IP Lite](https://db-ip.com/db/lite.php), que publica una versión nueva cada mes. `npm run dev`, `npm test` y `npm run build` descargan la más reciente en `data/` cuando falta. Un despliegue conserva la versión con la que se compiló, y `location.lastUpdated` muestra su fecha.

El sitio en producción se mantiene actualizado por sí solo. Durante los diez primeros días de cada mes, [un flujo de trabajo programado](../../.github/workflows/refresh-geo-data.yml) comprueba si hay una versión nueva, vuelve a compilar el sitio y confirma que ya se sirven los datos nuevos.

Los datos de IP gratuitos son aproximados. El país y el proveedor suelen ser correctos; la ciudad puede ser una vecina.

<a id="privacy-and-safety"></a>
## Privacidad y seguridad

- Las comprobaciones de sitios web rechazan direcciones privadas, de loopback, de enlace local y otras reservadas, y vuelven a verificar cada redirección.
- Las consultas solo se guardan si Turso está configurado. Cada fila guardada contiene el objetivo, la respuesta y el user agent, nunca la dirección IP del visitante. Una consulta sin objetivo no se guarda.
- El límite de peticiones cuenta por dirección IP, en memoria. Si la dirección se desconoce, se usa una cookie `geoip_rlid` con un ID derivado de las cabeceras del navegador.
- No hay analíticas ni publicidad. El mapa carga sus imágenes desde OpenStreetMap.

<a id="deployment"></a>
## Despliegue

En Vercel, importa el repositorio y despliega; los valores por defecto funcionan. En otro servidor:

```bash
npm ci
npm run build
npm start
```

La aplicación escucha en el puerto 3001. Define `PUBLIC_APP_URL`, y `TRUST_PROXY_HEADERS=true` si se ejecuta detrás de tu propio proxy inverso. La compilación se detiene si faltan las bases de datos, de modo que no llega a publicarse una versión rota.

<a id="development"></a>
## Desarrollo

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en el puerto 3001 |
| `npm run dev:clean` | Lo mismo, tras borrar la salida de compilaciones anteriores |
| `npm test` | Pruebas |
| `npm run lint` | ESLint |
| `npm run typecheck` | Comprobación de TypeScript |
| `npm run build` | Compilación de producción |
| `npm run update-geo` | Descarga las bases de datos más recientes; añade `-- --force` para descargarlas de nuevo |

```text
app/          Páginas, estilos y rutas de la API
components/   Vista de resultados, mapa, cabecera y pie, referencia de la API
lib/          Consultas, comprobaciones de sitios web, límites de peticiones, configuración
scripts/      Descarga de bases de datos, verificaciones de compilación, utilidades de desarrollo
tests/        Pruebas de las rutas, las consultas, la seguridad y el contenido de las páginas
```

Si el servidor de desarrollo falla por un chunk ausente o con `MODULE_NOT_FOUND`, detenlo y ejecuta `npm run dev:clean`.

<a id="contributing"></a>
## Contribuir

Los informes de errores y los pull requests son bienvenidos. Antes de abrir un pull request, ejecuta `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`; la CI ejecuta el lint, las pruebas, la compilación y una auditoría de dependencias.

<a id="license"></a>
## Licencia

El código se publica bajo la [Licencia MIT](../../LICENSE). Los datos de ubicación IP y de red son de [DB-IP](https://db-ip.com), con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Los datos del mapa son de los colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).
