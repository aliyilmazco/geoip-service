import crypto from "node:crypto";
import { isIP } from "node:net";

import { NextRequest } from "next/server";

import type { RequestInfo } from "@/lib/lookup-types";
import { runtimeConfig } from "@/lib/runtime-config";

export interface LookupExecutionContext {
  clientIp: string;
  requestId: string;
  timestamp: string;
  userAgent: string;
}

export function getTrustedClientIp(
  request: NextRequest,
  { trustProxyHeaders, isVercel } = runtimeConfig.proxy
): string | null {
  const platformIp = readCandidateIp((request as NextRequest & { ip?: string }).ip);

  if (platformIp) {
    return platformIp;
  }

  if (!trustProxyHeaders) {
    return null;
  }

  // Vercel overwrites x-forwarded-for but passes cf-connecting-ip through,
  // so a client could forge the Cloudflare header there.
  const cloudflareIp = isVercel
    ? null
    : readCandidateIp(request.headers.get("cf-connecting-ip"));

  if (cloudflareIp) {
    return cloudflareIp;
  }

  const forwardedIp = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((part) => readCandidateIp(part))
    .find((candidate): candidate is string => Boolean(candidate));

  return forwardedIp || readCandidateIp(request.headers.get("x-real-ip"));
}

export function getClientIp(request: NextRequest): string {
  return getTrustedClientIp(request) ?? "127.0.0.1";
}

function getRequestId(request: NextRequest) {
  return (
    request.headers.get("x-request-id") ||
    request.headers.get("x-correlation-id") ||
    crypto.randomUUID()
  );
}

export function createLookupExecutionContext(
  request: NextRequest
): LookupExecutionContext {
  return {
    clientIp: getClientIp(request),
    requestId: getRequestId(request),
    timestamp: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") || "",
  };
}

export function buildRequestInfo(
  request: NextRequest,
  context: LookupExecutionContext
): RequestInfo {
  return {
    timestamp: context.timestamp,
    userAgent: context.userAgent || undefined,
    method: request.method,
    url: request.url,
    headers: {
      host: request.headers.get("host") || undefined,
      accept: request.headers.get("accept") || undefined,
      contentType: request.headers.get("content-type") || undefined,
      requestId: context.requestId,
    },
  };
}

function readCandidateIp(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const candidate = value.trim().replace(/^\[/, "").replace(/\]$/, "");
  return isIP(candidate) ? candidate : null;
}
