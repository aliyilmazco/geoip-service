<p align="center">
  <img src="../../public/brand/geoip-service-logo.svg" alt="Logotipo do GeoIP Service" width="128" height="128">
</p>

<h1 align="center">GeoIP Service</h1>

<p align="center">
  <b>Consulte um endereço IP ou um site e veja onde ele está, quem o opera e como está configurado.</b><br>
  Uma única caixa de busca, um único endpoint JSON, sem chave de API.
</p>

<p align="center">
  <a href="https://ip.aliyilmaz.co"><code>ip.aliyilmaz.co</code></a>
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/geoip-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://ip.aliyilmaz.co"><img src="https://img.shields.io/website?url=https%3A%2F%2Fip.aliyilmaz.co&amp;label=live%20site&amp;up_color=0000f2" alt="Status do site em produção"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-0000f2" alt="Node.js 24"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0000f2" alt="Next.js 15"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-0000f2" alt="Licença MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.fr.md">Français</a> ·
  <b>Português (Brasil)</b> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

<p align="center"><i>Esta é uma tradução. Em caso de divergência, a referência é o <a href="../../README.md">README em inglês</a>.</i></p>

<p align="center">
  <a href="#highlights">Destaques</a> ·
  <a href="#quick-start">Início rápido</a> ·
  <a href="#what-it-reports">O que é informado</a> ·
  <a href="#api">API</a> ·
  <a href="#configuration">Configuração</a> ·
  <a href="#location-data">Dados de localização</a> ·
  <a href="#deployment">Implantação</a> ·
  <a href="#development">Desenvolvimento</a>
</p>

<p align="center">
  <img src="../../public/brand/screenshot-hero.png" alt="Um endereço IP com sua localização, provedor, hora local e mapa" width="900">
</p>

<a id="highlights"></a>
## Destaques

- **Uma única caixa de busca.** Digite um endereço IPv4 ou IPv6, um domínio ou uma URL completa. O tipo é detectado.
- **A resposta primeiro.** A página mostra o endereço, o local, o provedor e a hora local. Todo o resto, inclusive o JSON bruto, fica em linhas recolhidas.
- **Bancos de dados locais.** Os dados de localização e de rede são lidos de arquivos no servidor, portanto, por padrão, o endereço não é enviado a outro serviço de consulta.
- **Verificações de sites.** Registros DNS, redirecionamentos, cabeçalhos, certificado TLS, metadados da página, `robots.txt` e `sitemap.xml` em uma única requisição.
- **Dados atualizados.** O site em produção incorpora sozinho cada lançamento mensal dos bancos de dados.
- **Uma API para construir em cima.** Códigos de erro estáveis, cabeçalhos de limite de requisições e um documento OpenAPI.

<a id="quick-start"></a>
## Início rápido

Você precisa do [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/aliyilmazco/geoip-service.git
cd geoip-service
npm install
npm run dev
```

Abra <http://localhost:3001>. Na primeira execução, os bancos de dados de localização são baixados, cerca de 135 MB descompactados. Nenhuma configuração é necessária.

<a id="what-it-reports"></a>
## O que é informado

| Você informa | Você recebe |
| --- | --- |
| Nada | Seu próprio endereço, com localização, provedor, dispositivo, conexão e sinais de risco |
| Um endereço IPv4 ou IPv6 | País, região, cidade, coordenadas, fuso horário, provedor e ASN |
| Um domínio ou uma URL | A localização do servidor, registros DNS, redirecionamentos, status e cabeçalhos HTTP, certificado TLS, metadados da página e uma lista de verificações aprovadas e reprovadas |

<p align="center">
  <img src="../../public/brand/how-it-works.svg" alt="Um endereço IP passa pelas consultas de localização e de rede. Um site passa pelas verificações de DNS, HTTP, TLS e da página, e o endereço do seu servidor recebe a mesma consulta de localização. Os dois caminhos terminam em uma única resposta, na página e em JSON." width="900">
</p>

<p align="center">
  <img src="../../public/brand/screenshot-analysis.png" alt="Consulta de um site com status, conexão, hospedagem e verificações" width="49%">
  <img src="../../public/brand/screenshot-details.png" alt="Detalhes da consulta de um site, com as verificações abertas" width="49%">
</p>

<a id="api"></a>
## API

| Endpoint | Retorna |
| --- | --- |
| `GET /api/lookup` | O endereço de onde veio a requisição |
| `GET /api/lookup?target={target}` | Um endereço IP, um domínio ou uma URL; o tipo é detectado |
| `GET /api/lookup/{target}` | A mesma consulta, com o alvo no caminho |
| `GET /api/swagger` | O documento OpenAPI |

```bash
curl "https://ip.aliyilmaz.co/api/lookup?target=8.8.8.8"
```

```jsonc
// Resumido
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

Toda resposta de consulta traz `status`, `requestId`, `timestamp` e `rateLimit`. Consultas de sites acrescentam um objeto `website`. A [referência da API](https://ip.aliyilmaz.co/docs) descreve os parâmetros, campos e respostas.

<a id="errors"></a>
### Erros

Uma consulta que falha traz `"status": "error"`, uma mensagem legível em `error` e um código estável em `details.code`.

| HTTP | `details.code` | Significado |
| --- | --- | --- |
| 200 | `IP_LOCATION_UNAVAILABLE` | O endereço é válido, mas não tem localização, por exemplo um endereço privado |
| 400 | `INVALID_TARGET`, `INVALID_IP` | O alvo não é um endereço IP, um domínio nem uma URL |
| 400 | `TARGET_NOT_ALLOWED` | O site aponta para um endereço privado ou reservado |
| 429 | `RATE_LIMITED` | Requisições demais; aguarde os segundos indicados em `Retry-After` |
| 502 | `TARGET_UNRESOLVED`, `TARGET_UNREACHABLE`, `TARGET_REFUSED`, `TARGET_TIMEOUT`, `TLS_PROBE_FAILED`, `TOO_MANY_REDIRECTS` | Não foi possível verificar o site |
| 500 | `LOOKUP_FAILED` | Um erro inesperado |

<a id="rate-limits"></a>
### Limites de requisições

Os limites valem por visitante e por minuto. Clientes de linha de comando e bots recebem cerca de 40% desses valores.

| Requisição | Limite | Mesmo alvo novamente |
| --- | --- | --- |
| Seu próprio endereço | 20 | – |
| Endereço IP | 12 | 6 |
| Site | 6 | 3 |
| Documento OpenAPI | 30 | – |

As respostas informam o estado atual em `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `X-RateLimit-Reset`. Os contadores ficam na memória de cada instância do servidor.

<a id="configuration"></a>
## Configuração

Todas as configurações são opcionais. Para alterar alguma, copie o arquivo de exemplo e edite-o:

```bash
cp .env.example .env.local
```

| Variável | Padrão | Para que serve |
| --- | --- | --- |
| `PUBLIC_APP_URL` | `http://localhost:3001` | Endereço público no documento OpenAPI; detectado na Vercel |
| `SUPPORT_EMAIL` | `support@example.com` | Endereço de contato no documento OpenAPI |
| `TRUST_PROXY_HEADERS` | `false` | Ler o endereço do visitante nos cabeçalhos do proxy; ative somente atrás de um proxy que você controle. A Vercel não precisa disso |
| `GEOIP_DATA_PATH` | `data/` | Pasta com os dois arquivos `.mmdb` |
| `ALLOW_INSECURE_IP_API` | `false` | Consultar o `ip-api.com` sobre sinais de rede móvel, proxy e hospedagem. Envia o endereço por HTTP sem criptografia; sem isso, esses campos são `null` |
| `WEBSITE_TARGET_ALLOWLIST` | não definida | Nomes de host, separados por vírgulas, que podem resolver para endereços privados |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | não definidas | Armazenar as consultas com alvo em um banco de dados [Turso](https://turso.tech) |
| `TURSO_LOGGING_ENABLED` | ativado quando ambas estão definidas | Defina como `false` para parar de armazenar |

O [`.env.example`](../../.env.example) também lista os tempos limite e os limites de requisições.

<a id="location-data"></a>
## Dados de localização

Os bancos de dados de cidades e redes vêm do [DB-IP Lite](https://db-ip.com/db/lite.php), que publica uma nova versão todo mês. `npm run dev`, `npm test` e `npm run build` baixam a mais recente em `data/` quando ela está ausente. Uma implantação mantém a versão com a qual foi compilada, e `location.lastUpdated` mostra a data dela.

O site em produção se mantém atualizado sozinho. Nos dez primeiros dias de cada mês, [um workflow agendado](../../.github/workflows/refresh-geo-data.yml) verifica se há uma nova versão, recompila o site e confirma que os novos dados estão sendo servidos.

Dados de IP gratuitos são aproximados. O país e o provedor geralmente estão corretos; a cidade pode ser uma vizinha.

<a id="privacy-and-safety"></a>
## Privacidade e segurança

- As verificações de sites recusam endereços privados, de loopback, link-local e outros reservados, e testam novamente cada redirecionamento.
- As consultas só são armazenadas quando o Turso está configurado. Uma linha armazenada contém o alvo, a resposta e o user agent, nunca o endereço IP do visitante. Uma consulta sem alvo não é armazenada.
- O limite de requisições é contado por endereço IP, em memória. Quando o endereço é desconhecido, usa-se um cookie `geoip_rlid` com um ID derivado dos cabeçalhos do navegador.
- Não há análise de tráfego nem publicidade. O mapa carrega as imagens do OpenStreetMap.

<a id="deployment"></a>
## Implantação

Na Vercel, importe o repositório e faça a implantação; os padrões funcionam. Em outro servidor:

```bash
npm ci
npm run build
npm start
```

A aplicação escuta na porta 3001. Defina `PUBLIC_APP_URL`, e `TRUST_PROXY_HEADERS=true` se ela rodar atrás do seu próprio proxy reverso. A compilação é interrompida se os bancos de dados estiverem ausentes, para que uma versão quebrada não vá ao ar.

<a id="development"></a>
## Desenvolvimento

| Comando | Para que serve |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento na porta 3001 |
| `npm run dev:clean` | O mesmo, depois de limpar a saída de compilações anteriores |
| `npm test` | Testes |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação do TypeScript |
| `npm run build` | Compilação de produção |
| `npm run update-geo` | Baixar os bancos de dados mais recentes; acrescente `-- --force` para baixar novamente |

```text
app/          Páginas, estilos e rotas da API
components/   Exibição dos resultados, mapa, cabeçalho e rodapé, referência da API
lib/          Consultas, verificações de sites, limites de requisições, configuração
scripts/      Download dos bancos de dados, checagens de compilação, utilitários de desenvolvimento
tests/        Testes das rotas, das consultas, da segurança e do conteúdo das páginas
```

Se o servidor de desenvolvimento falhar por um chunk ausente ou com `MODULE_NOT_FOUND`, pare-o e execute `npm run dev:clean`.

<a id="contributing"></a>
## Como contribuir

Relatos de bugs e pull requests são bem-vindos. Antes de abrir um pull request, execute `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`; a CI executa o lint, os testes, a compilação e uma auditoria de dependências.

<a id="license"></a>
## Licença

O código é distribuído sob a [Licença MIT](../../LICENSE). Os dados de localização de IP e de rede são do [DB-IP](https://db-ip.com), licenciados sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Os dados do mapa são dos colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright).
