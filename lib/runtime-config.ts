const DEFAULT_APP_URL = "http://localhost:3001";
const DEFAULT_SUPPORT_EMAIL = "support@example.com";

function readBooleanEnv(name: string, fallback: boolean) {
  const raw = process.env[name]?.trim().toLowerCase();

  if (!raw) {
    return fallback;
  }

  if (["1", "true", "yes", "on"].includes(raw)) {
    return true;
  }

  if (["0", "false", "no", "off"].includes(raw)) {
    return false;
  }

  return fallback;
}

function readNumberEnv(name: string, fallback: number) {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }

  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readStringEnv(name: string, fallback: string) {
  const raw = process.env[name]?.trim();
  return raw ? raw : fallback;
}

function readOptionalStringEnv(name: string) {
  const raw = process.env[name]?.trim();
  return raw ? raw : null;
}

function normalizeBaseUrl(value: string) {
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_APP_URL;
  }
}

// Vercel sets the client IP headers itself, so a TRUST_PROXY_HEADERS value left
// over from local setup must not turn them off there.
export function resolveTrustProxyHeaders(isVercel: boolean) {
  return isVercel || readBooleanEnv("TRUST_PROXY_HEADERS", false);
}

const isVercel = process.env.VERCEL === "1";
const vercelProductionHost = readOptionalStringEnv("VERCEL_PROJECT_PRODUCTION_URL");
const vercelProductionUrl = vercelProductionHost ? `https://${vercelProductionHost}` : null;
const tursoDatabaseUrl = readOptionalStringEnv("TURSO_DATABASE_URL");
const tursoAuthToken = readOptionalStringEnv("TURSO_AUTH_TOKEN");

export const runtimeConfig = {
  appUrl: normalizeBaseUrl(
    readStringEnv("PUBLIC_APP_URL", vercelProductionUrl ?? DEFAULT_APP_URL)
  ),
  supportEmail: readStringEnv("SUPPORT_EMAIL", DEFAULT_SUPPORT_EMAIL),
  proxy: {
    isVercel,
    trustProxyHeaders: resolveTrustProxyHeaders(isVercel),
  },
  isp: {
    endpointBaseUrl: readStringEnv("ISP_PROVIDER_BASE_URL", "http://ip-api.com"),
    timeoutMs: readNumberEnv("ISP_PROVIDER_TIMEOUT_MS", 5_000),
    cacheTtlMs: readNumberEnv("ISP_PROVIDER_CACHE_TTL_MS", 900_000),
  },
  websiteProbe: {
    timeoutMs: readNumberEnv("WEBSITE_PROBE_TIMEOUT_MS", 8_000),
    maxRedirects: readNumberEnv("WEBSITE_PROBE_MAX_REDIRECTS", 5),
    // Fixed on purpose: a smaller value makes large sites look unreachable.
    maxHtmlBytes: 2 * 1024 * 1024,
    assetProbeTimeoutMs: readNumberEnv("WEBSITE_ASSET_TIMEOUT_MS", 5_000),
    assetProbeMaxBytes: readNumberEnv("WEBSITE_ASSET_MAX_BYTES", 64 * 1024),
    dnsCacheTtlMs: readNumberEnv("WEBSITE_DNS_CACHE_TTL_MS", 300_000),
    tlsTimeoutMs: readNumberEnv("WEBSITE_TLS_TIMEOUT_MS", 5_000),
  },
  lookupLogging: {
    enabled: readBooleanEnv(
      "TURSO_LOGGING_ENABLED",
      Boolean(tursoDatabaseUrl && tursoAuthToken)
    ),
    databaseUrl: tursoDatabaseUrl,
    authToken: tursoAuthToken,
  },
} as const;

export function getOpenApiServers() {
  return [
    {
      url: runtimeConfig.appUrl,
      description:
        runtimeConfig.appUrl === DEFAULT_APP_URL
          ? "Local development server"
          : "Configured deployment",
    },
  ];
}
