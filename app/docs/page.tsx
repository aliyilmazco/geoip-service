"use client";

import { useEffect, useState } from "react";

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SwaggerUIEmbed } from "@/components/swagger-ui-embed";

import "swagger-ui-react/swagger-ui.css";

const ENDPOINTS = [
  { path: "/api/lookup", text: "Your own IP address" },
  { path: "/api/lookup?target=example.com", text: "Any IP address, domain, or URL" },
  { path: "/api/lookup/8.8.8.8", text: "The same lookup, with the target in the path" },
  { path: "/api/swagger", text: "The OpenAPI document" },
];

export default function SwaggerPage() {
  const [spec, setSpec] = useState<object | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSpec() {
      try {
        const response = await fetch("/api/swagger");
        if (!response.ok) {
          const retryAfterSeconds = Number.parseInt(
            response.headers.get("retry-after") || "",
            10
          );
          if (response.status === 429 && Number.isFinite(retryAfterSeconds)) {
            throw new Error(
              `Documentation requests are temporarily throttled. Try again in ${retryAfterSeconds} seconds.`
            );
          }

          throw new Error(`Could not load the documentation: ${response.status}`);
        }

        const nextSpec = (await response.json()) as object;
        if (!active) {
          return;
        }

        setSpec(nextSpec);
      } catch (requestError) {
        if (!active) {
          return;
        }

        setError((requestError as Error).message);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadSpec();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page">
      <SiteHeader current="api" />

      <main className="api">
        <h1>API</h1>
        <p className="api-intro">
          Every lookup on this site is one GET request that returns JSON. No key needed.
        </p>

        <ul className="endpoints">
          {ENDPOINTS.map((endpoint) => (
            <li key={endpoint.path}>
              <a href={endpoint.path}>
                <code>GET {endpoint.path}</code>
              </a>
              <span>{endpoint.text}</span>
            </li>
          ))}
        </ul>

        <h2>Try it</h2>
        {loading ? <p role="status">Loading the reference…</p> : null}
        {!loading && error ? (
          <p role="alert" className="api-error">
            {error}
          </p>
        ) : null}
        {!loading && !error && spec ? <SwaggerUIEmbed spec={spec} /> : null}

        <SiteFooter />
      </main>
    </div>
  );
}
