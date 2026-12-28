import { NextResponse, type NextRequest } from "next/server";
import { legacyRedirects } from "@/config/redirects";

const TURNSTILE = "https://challenges.cloudflare.com";
const MAPS = "https://www.google.com";
// Consently cookie banner: settings API + Privacy Centre iframe, logo/icons on Supabase storage.
const CONSENTLY = "https://www.consently.in";
const CONSENTLY_ASSETS = "https://zuvrnjambeziurmallbn.supabase.co";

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

  // <script> elements require the nonce. Styles allow 'unsafe-inline' because Consently injects
  // un-nonced <style> tags (a nonce would make browsers ignore 'unsafe-inline'). See SECURITY.md §CSP.
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: ${CONSENTLY_ASSETS}`,
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE} ${CONSENTLY} ${analytics}${isDev ? " ws:" : ""}`.trim(),
    `frame-src ${TURNSTILE} ${MAPS} ${CONSENTLY}`,
    // blob: for Consently's "Listen" (text-to-speech) button.
    "media-src 'self' blob:",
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
  requestHeaders.set("x-admin", /^\/admin(\/|$)/.test(pathname) ? "1" : "");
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
