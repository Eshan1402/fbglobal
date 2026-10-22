import { NextResponse, type NextRequest } from "next/server";
import { legacyRedirects } from "@/config/redirects";

const TURNSTILE = "https://challenges.cloudflare.com";
const MAPS = "https://www.google.com";

function analyticsOrigin(): string {
  const src = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
  try {
    return src ? new URL(src).origin : "";
  } catch {
    return "";
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.toLowerCase().endsWith(".aspx")) {
    const target = legacyRedirects[pathname.toLowerCase()] ?? "/";
    return NextResponse.redirect(new URL(target, request.url), 301);
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const analytics = analyticsOrigin();

  // style-src-attr allows style="" attributes only (Motion/next/image initial styles).
  // <style> and <script> elements still require the nonce. See SECURITY.md §CSP.
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    // Dev only: Turbopack injects un-nonced <style> tags for HMR. Production stays nonce-only.
    isDev ? "style-src 'self' 'unsafe-inline'" : `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE} ${analytics}${isDev ? " ws:" : ""}`.trim(),
    `frame-src ${TURNSTILE} ${MAPS}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "manifest-src 'self'",
    "worker-src 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|.well-known).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
