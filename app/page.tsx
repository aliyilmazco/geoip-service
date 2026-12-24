"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { LocationMap } from "@/components/location-map";
import { Answer, Details } from "@/components/lookup-result";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { LookupResult } from "@/lib/lookup-types";
import { buildResultView } from "@/lib/result-view";

type LocationData = LookupResult;

const CURRENT_IP_LOOKUP_KEY = "__current_ip__";
const GLOBAL_LOOKUP_COOLDOWN_MS = 1500;
const SAME_TARGET_LOOKUP_COOLDOWN_MS = 8000;

type LookupIntent = {
  key: string;
  path: string;
};

type LookupHistoryEntry = {
  key: string;
  startedAt: number;
};

async function parseLookupResponse(response: Response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return (await response.json()) as LocationData;
  }

  const fallbackMessage = await response.text();
  return {
    status: "error",
    lookupType: "ip",
    query: "",
    ip: "",
    error: fallbackMessage || `Request failed: ${response.status}`,
    details: {
      reason: "Unexpected non-JSON response",
      explanation: "The server returned a response that could not be parsed as JSON.",
      recommendations: ["Retry the request"],
    },
  } satisfies LocationData;
}

function normalizeLookupKey(target?: string) {
  const normalized = target?.trim().toLowerCase();
  return normalized || CURRENT_IP_LOOKUP_KEY;
}

function getRetryAfterSeconds(response: Response, data: LocationData) {
  const retryAfterHeader = Number.parseInt(
    response.headers.get("retry-after") || "",
    10
  );

  if (Number.isFinite(retryAfterHeader) && retryAfterHeader > 0) {
    return retryAfterHeader;
  }

  if (typeof data.rateLimit?.retryAfterSeconds === "number") {
    return data.rateLimit.retryAfterSeconds;
  }

  if (
    data.details &&
    typeof data.details === "object" &&
    "retryAfterSeconds" in data.details &&
    typeof data.details.retryAfterSeconds === "number"
  ) {
    return data.details.retryAfterSeconds;
  }

  if (
    data.details &&
    typeof data.details === "object" &&
    "rateLimit" in data.details &&
    data.details.rateLimit &&
    typeof data.details.rateLimit === "object" &&
    "retryAfterSeconds" in data.details.rateLimit &&
    typeof data.details.rateLimit.retryAfterSeconds === "number"
  ) {
    return data.details.rateLimit.retryAfterSeconds;
  }

  return undefined;
}

function buildResponseErrorMessage(data: LocationData, status: number) {
  if (data.error) {
    return data.error;
  }

  if (
    data.details &&
    typeof data.details === "object" &&
    "reason" in data.details &&
    typeof data.details.reason === "string"
  ) {
    return data.details.reason;
  }

  return `Request failed: ${status}`;
}

function formatCooldownMessage(repeatedTarget: boolean) {
  return repeatedTarget
    ? "You just looked this up. You can run it again in a few seconds."
    : "One moment before the next lookup.";
}

function formatRateLimitMessage(data: LocationData, retryAfterSeconds: number) {
  const baseMessage = data.error?.trim() || "Too many requests";
  return `${baseMessage}. Try again in ${retryAfterSeconds} seconds.`;
}

export default function Home() {
  const [ipInput, setIpInput] = useState("");
  const [result, setResult] = useState<{ data: LocationData; own: boolean } | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingTarget, setPendingTarget] = useState("");
  const [error, setError] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState<number | null>(null);
  const [cooldownMessage, setCooldownMessage] = useState("");
  const [cooldownNow, setCooldownNow] = useState(() => Date.now());

  const inputRef = useRef<HTMLInputElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const autoLookupStartedRef = useRef(false);
  const lastLookupRef = useRef<LookupHistoryEntry | null>(null);
  const requestSequenceRef = useRef(0);

  const cooldownRemainingMs = cooldownUntil
    ? Math.max(0, cooldownUntil - cooldownNow)
    : 0;
  const cooldownRemainingSeconds = Math.ceil(cooldownRemainingMs / 1000);
  const actionsDisabled = loading || cooldownRemainingMs > 0;

  const applyCooldown = useCallback((durationMs: number, message: string) => {
    const nextCooldownUntil = Date.now() + durationMs;

    setCooldownUntil((current) =>
      current ? Math.max(current, nextCooldownUntil) : nextCooldownUntil
    );
    setCooldownMessage(message);
    setCooldownNow(Date.now());
  }, []);

  const performLookup = useCallback(
    async (intent: LookupIntent) => {
      const now = Date.now();
      const lastLookup = lastLookupRef.current;

      if (lastLookup) {
        const repeatedTarget = lastLookup.key === intent.key;
        const requiredCooldownMs = repeatedTarget
          ? SAME_TARGET_LOOKUP_COOLDOWN_MS
          : GLOBAL_LOOKUP_COOLDOWN_MS;
        const remainingMs = lastLookup.startedAt + requiredCooldownMs - now;

        if (remainingMs > 0) {
          // Nothing was sent, so show the countdown instead of a server error.
          applyCooldown(remainingMs, formatCooldownMessage(repeatedTarget));
          return;
        }
      }

      const requestId = requestSequenceRef.current + 1;
      requestSequenceRef.current = requestId;
      lastLookupRef.current = {
        key: intent.key,
        startedAt: now,
      };

      abortControllerRef.current?.abort();
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setLoading(true);
      setPendingTarget(intent.key === CURRENT_IP_LOOKUP_KEY ? "" : intent.key);
      setError("");
      setCooldownUntil(null);
      setCooldownMessage("");

      try {
        const response = await fetch(intent.path, {
          signal: abortController.signal,
          cache: "no-store",
        });
        const data = await parseLookupResponse(response);

        if (requestId !== requestSequenceRef.current) {
          return;
        }

        if (response.status === 429) {
          const retryAfterSeconds = getRetryAfterSeconds(response, data) || 5;
          const message = formatRateLimitMessage(data, retryAfterSeconds);

          applyCooldown(retryAfterSeconds * 1000, message);
          setResult(null);
          setError(message);
          return;
        }

        if (!response.ok) {
          setResult(null);
          setError(buildResponseErrorMessage(data, response.status));
          return;
        }

        setResult({ data, own: intent.key === CURRENT_IP_LOOKUP_KEY });
      } catch (requestError) {
        if ((requestError as Error).name === "AbortError") {
          return;
        }

        if (requestId !== requestSequenceRef.current) {
          return;
        }

        setResult(null);
        setError(
          "An error occurred while connecting to the server: " +
            (requestError as Error).message
        );
      } finally {
        if (requestId === requestSequenceRef.current) {
          setLoading(false);

          if (abortControllerRef.current === abortController) {
            abortControllerRef.current = null;
          }
        }
      }
    },
    [applyCooldown]
  );

  const lookupMyIp = useCallback(async () => {
    await performLookup({
      key: CURRENT_IP_LOOKUP_KEY,
      path: "/api/lookup",
    });
  }, [performLookup]);

  const lookupCustomTarget = useCallback(
    async (target: string) => {
      await performLookup({
        key: normalizeLookupKey(target),
        path: `/api/lookup?target=${encodeURIComponent(target)}`,
      });
    },
    [performLookup]
  );

  useEffect(() => {
    if (autoLookupStartedRef.current) {
      return undefined;
    }

    autoLookupStartedRef.current = true;

    const timer = window.setTimeout(() => {
      void lookupMyIp();
    }, 250);

    return () => {
      window.clearTimeout(timer);
      requestSequenceRef.current += 1;
      abortControllerRef.current?.abort();
    };
  }, [lookupMyIp]);

  useEffect(() => {
    if (!cooldownUntil) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCooldownNow(Date.now());
    }, 250);

    return () => window.clearInterval(interval);
  }, [cooldownUntil]);

  useEffect(() => {
    if (!cooldownUntil || cooldownRemainingMs > 0) {
      return;
    }

    setCooldownUntil(null);
    setCooldownMessage("");
  }, [cooldownRemainingMs, cooldownUntil]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextIp = ipInput.trim();
    if (!nextIp) {
      setError("Enter an IP address or a website first.");
      inputRef.current?.focus();
      return;
    }

    void lookupCustomTarget(nextIp);
  }

  function handleShowMyIp() {
    setIpInput("");
    // The button goes away once the result is in, so keep the focus on the page.
    mainRef.current?.focus({ preventScroll: true });
    void lookupMyIp();
  }

  const view = result ? buildResultView(result.data, { own: result.own }) : null;
  const pending = loading && !view;
  const stale = loading && Boolean(view);
  const hint =
    error ||
    (cooldownRemainingMs > 0 ? cooldownMessage : "") ||
    (stale ? `Looking up ${pendingTarget || "your IP address"}…` : "");

  return (
    <div className="page">
      <SiteHeader current="lookup" />

      <main ref={mainRef} className="lookup" data-stale={stale} tabIndex={-1}>
        <div className="lookup-main">
          <form className="search" onSubmit={handleSubmit} noValidate>
            <label htmlFor="target">Look up an IP address or website</label>
            <div className="search-row">
              <input
                ref={inputRef}
                id="target"
                name="target"
                type="text"
                inputMode="url"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={ipInput}
                onChange={(event) => setIpInput(event.target.value)}
                placeholder="8.8.8.8 or example.com"
                aria-invalid={Boolean(error)}
                aria-describedby="search-hint"
              />
              <button type="submit" disabled={actionsDisabled}>
                {cooldownRemainingMs > 0 ? `Wait ${cooldownRemainingSeconds}s` : "Look up"}
              </button>
            </div>
            <div className="search-foot">
              <p id="search-hint" data-error={Boolean(error)} role="status">
                {hint}
              </p>
              {!pending && !result?.own ? (
                <button
                  type="button"
                  className="text-button"
                  disabled={actionsDisabled}
                  onClick={handleShowMyIp}
                >
                  Show my IP
                </button>
              ) : null}
            </div>
          </form>

          {view || pending ? <Answer view={view} pendingTarget={pendingTarget} busy={loading} /> : null}
        </div>

        <LocationMap point={view?.map ?? null} pending={pending} />

        <div className="lookup-details">
          {result && view ? <Details sections={view.sections} raw={result.data} /> : null}
          <SiteFooter />
        </div>
      </main>
    </div>
  );
}
