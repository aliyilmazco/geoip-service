<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="Logo de GeoIP Service" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Recherchez une adresse IP ou un site web pour voir où il se trouve, qui l'exploite et comment il est configuré.</b><br>
  Un seul champ de recherche, un seul point de terminaison JSON, aucune clé d'API.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="État du site en ligne"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="Licence MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <b>Français</b> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Ceci est une traduction. En cas de divergence, le <a href="../../README.md">README anglais</a> fait foi.</i></p>

<p align="center">
  <a href="#highlights">Points forts</a> ·
  <a href="#quick-start">Démarrage rapide</a> ·
  <a href="#what-it-reports">Informations fournies</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#location-data">Données de localisation</a> ·
  <a href="#deployment">Déploiement</a> ·
  <a href="#development">Développement</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="Une adresse IP avec sa localisation, son fournisseur, l'heure locale et une carte" width="900">
</p>

<a id="highlights"></a>
## Points forts

- **Un seul champ de recherche.** Saisissez une adresse IPv4 ou IPv6, un domaine ou une URL complète. Le type est détecté.
- **La réponse d'abord.** La page affiche l'adresse, le lieu, le fournisseur et l'heure locale. Tout le reste, y compris le JSON brut, se trouve dans des lignes repliées.
- **Bases de données locales.** Les données de localisation et de réseau sont lues dans des fichiers sur le serveur ; par défaut, une adresse n'est donc pas envoyée à un autre service de recherche.
- **Vérification de sites web.** Enregistrements DNS, redirections, en-têtes, certificat TLS, métadonnées de la page, `robots.txt` et `sitemap.xml` en une seule requête.
- **Données à jour.** Le site en ligne intègre de lui-même chaque publication mensuelle des bases de données.
- **Une API sur laquelle construire.** Des codes d'erreur stables, des en-têtes de limitation de débit et un document OpenAPI.

<a id="quick-start"></a>
## Démarrage rapide

Il vous faut [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Ouvrez <http://localhost:3001>. Au premier démarrage, les bases de localisation sont téléchargées, soit environ 135 Mo une fois décompressées. Aucune configuration n'est nécessaire.

<a id="what-it-reports"></a>
## Informations fournies

| Vous saisissez | Vous obtenez |
| --- | --- |
| Rien | Votre propre adresse, avec sa localisation, son fournisseur, l'appareil, la connexion et des indicateurs de risque |
| Une adresse IPv4 ou IPv6 | Pays, région, ville, coordonnées, fuseau horaire, fournisseur et ASN |
| Un domaine ou une URL | La localisation de son serveur, les enregistrements DNS, les redirections, le statut et les en-têtes HTTP, le certificat TLS, les métadonnées de la page et la liste des vérifications réussies et échouées |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="Une adresse IP passe par les recherches de localisation et de réseau. Un site web passe par les vérifications DNS, HTTP, TLS et de la page, et l'adresse de son serveur fait l'objet de la même recherche de localisation. Les deux aboutissent à une seule réponse, sur la page et en JSON." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="La recherche d'un site web avec son statut, sa connexion, son hébergeur et les vérifications" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Les détails de la recherche d'un site web, avec les vérifications dépliées" width="49%">
</p>

<a id="api"></a>
## API

| Point de terminaison | Renvoie |
| --- | --- |
| `GET /api/lookup` | L'adresse d'où provient la requête |
| `GET /api/lookup?target={target}` | Une adresse IP, un domaine ou une URL ; le type est détecté |
| `GET /api/lookup/{target}` | La même recherche, avec la cible dans le chemin |
| `GET /api/swagger` | Le document OpenAPI |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Abrégé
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

Chaque réponse contient `status`, `requestId`, `timestamp` et `rateLimit`. Les recherches de sites web ajoutent un objet `website`. La [référence de l'API](https://ip.aliyilmaz.co/docs) décrit les paramètres, les champs et les réponses.

<a id="errors"></a>
### Erreurs

Une recherche en échec contient `"status": "error"`, un message lisible dans `error` et un code stable dans `details.code`.

| HTTP | `details.code` | Signification |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | L'adresse est valide mais n'a pas de localisation, par exemple une adresse privée |
| 400 | `INVALID_TARGET`, `INVALID_IP` | La cible n'est ni une adresse IP, ni un domaine, ni une URL |
| 400 | `TARGET_NOT_ALLOWED` | Le site web pointe vers une adresse privée ou réservée |
| 429 | `RATE_LIMITED` | Trop de requêtes ; attendez le nombre de secondes indiqué dans `Retry-After` |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Le site web n'a pas pu être vérifié |
| 500 | `LOOKUP_FAILED` | Une erreur inattendue |

<a id="rate-limits"></a>
### Limites de débit

Les limites s'appliquent par visiteur et par minute. Les clients en ligne de commande et les robots disposent d'environ 40 % de ces valeurs.

| Requête | Limite | Même cible à nouveau |
| --- | --- | --- |
| Votre propre adresse | 20 | – |
| Adresse IP | 12 | 6 |
| Site web | 6 | 3 |
| Document OpenAPI | 30 | – |

Les réponses indiquent l'état actuel dans `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset`. Les compteurs résident dans la mémoire de chaque instance du serveur.

<a id="configuration"></a>
## Configuration

Tous les réglages sont facultatifs. Pour en modifier un, copiez le fichier d'exemple et éditez-le :

```bash
cp .env.example .env.local
```

| Variable | Valeur par défaut | Rôle |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Adresse publique dans le document OpenAPI ; détectée sur Vercel |
| `SUPPORT_EMAIL` | `support@example.com` | Adresse de contact dans le document OpenAPI |
| `TRUST_PROXY_HEADERS` | `false` | Lire l'adresse du visiteur dans les en-têtes du proxy ; à activer uniquement derrière un proxy que vous contrôlez. Vercel n'en a pas besoin |
| `GEOIP_DATA_PATH` | `data/` | Dossier contenant les deux fichiers `.mmdb` |
| `ALLOW_INSECURE_IP_API` | `false` | Interroger `ip-api.com` pour les indicateurs de réseau mobile, de proxy et d'hébergement. L'adresse est envoyée en HTTP non chiffré ; sans cette option, ces champs valent `null` |
| `WEBSITE_TARGET_ALLOWLIST` | non définie | Noms d'hôte, séparés par des virgules, autorisés à pointer vers des adresses privées |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | non définies | Enregistrer les recherches ciblées dans une base [Turso](https://turso.tech) |
| `TURSO_LOGGING_ENABLED` | activé si les deux sont définies | Mettre à `false` pour arrêter l'enregistrement |

[`.env.example`](../../.env.example) répertorie aussi les délais d'expiration et les limites de débit.

<a id="location-data"></a>
## Données de localisation

Les bases des villes et des réseaux proviennent de [DB-IP Lite](https://db-ip.com/db/lite.php), qui publie une nouvelle version chaque mois. `npm run dev`, `npm test` et `npm run build` téléchargent la plus récente dans `data/` lorsqu'elle est absente. Un déploiement conserve la version avec laquelle il a été construit, et `location.lastUpdated` en indique la date.

Le site en ligne se tient à jour tout seul. Pendant les dix premiers jours de chaque mois, [un workflow planifié](../../.github/workflows/refresh-geo-data.yml) vérifie si une nouvelle version est disponible, reconstruit le site et confirme que les nouvelles données sont bien servies.

Les données IP gratuites sont approximatives. Le pays et le fournisseur sont généralement exacts ; la ville peut être une ville voisine.

<a id="privacy-and-safety"></a>
## Confidentialité et sécurité

- Les vérifications de sites web refusent les adresses privées, de bouclage, de liaison locale et autres adresses réservées, et contrôlent de nouveau chaque redirection.
- Les recherches ne sont enregistrées que si Turso est configuré. Une ligne enregistrée contient la cible, la réponse et le user agent, jamais l'adresse IP du visiteur. Une recherche sans cible n'est pas enregistrée.
- La limite de débit est comptée par adresse IP, en mémoire. Lorsque l'adresse est inconnue, un cookie `geoip_rlid` est utilisé, avec un identifiant dérivé des en-têtes du navigateur.
- Il n'y a ni outil d'analyse ni publicité. La carte charge ses images depuis OpenStreetMap.

<a id="deployment"></a>
## Déploiement

Sur Vercel, importez le dépôt et déployez ; les valeurs par défaut conviennent. Sur un autre hébergeur :

```bash
npm ci
npm run build
npm start
```

L'application écoute sur le port 3001. Définissez `PUBLIC_APP_URL`, ainsi que `TRUST_PROXY_HEADERS=true` si elle tourne derrière votre propre proxy inverse. La construction s'arrête si les bases de données sont absentes, ce qui évite de mettre en ligne une version défectueuse.

<a id="development"></a>
## Développement

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement sur le port 3001 |
| `npm run dev:clean` | Idem, après suppression des anciens fichiers de build |
| `npm test` | Tests |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript |
| `npm run build` | Build de production |
| `npm run update-geo` | Télécharger les bases les plus récentes ; ajoutez `-- --force` pour les télécharger à nouveau |

```text
app/          Pages, styles et routes de l'API
components/   Affichage des résultats, carte, en-tête et pied de page, référence de l'API
lib/          Recherches, vérification de sites web, limites de débit, configuration
scripts/      Téléchargement des bases, contrôles de build, outils de développement
tests/        Tests des routes, des recherches, de la sécurité et du contenu des pages
```

Si le serveur de développement échoue à cause d'un chunk manquant ou avec `MODULE_NOT_FOUND`, arrêtez-le et lancez `npm run dev:clean`.

<a id="contributing"></a>
## Contribuer

Les rapports de bogues et les pull requests sont les bienvenus. Avant d'ouvrir une pull request, lancez `npm run lint`, `npm run typecheck`, `npm test` et `npm run build` ; la CI exécute le lint, les tests, le build et un audit des dépendances.

<a id="license"></a>
## Licence

Le code est publié sous [licence MIT](../../LICENSE). Les données de localisation IP et de réseau sont fournies par [DB-IP](https://db-ip.com), sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les données cartographiques proviennent des contributeurs d'[OpenStreetMap](https://www.openstreetmap.org/copyright).
