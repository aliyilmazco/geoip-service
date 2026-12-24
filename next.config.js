const path = require("path");
const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  const isDevelopmentServer = phase === PHASE_DEVELOPMENT_SERVER;

  /** @type {import('next').NextConfig} */
  const nextConfig = {
    distDir: isDevelopmentServer ? ".next-dev" : ".next",
    outputFileTracingRoot: path.resolve(__dirname),
    // These files are opened by path at runtime, so tracing cannot find them:
    // the databases, and the route sources that hold the OpenAPI comments.
    outputFileTracingIncludes: {
      "/api/lookup": ["./data/*.mmdb"],
      "/api/lookup/**": ["./data/*.mmdb"],
      "/api/swagger": ["./app/api/**/*.ts"],
    },
  };

  return nextConfig;
};
