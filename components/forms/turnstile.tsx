"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loader: Promise<void> | null = null;

function load() {
  loader ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loader = null;
      reject(new Error("turnstile"));
    };
    document.head.appendChild(s);
  });
  return loader;
}

/** Cloudflare Turnstile (security, no tracking cookies). Renders the hidden cf-turnstile-response input. */
export function Turnstile({ resetKey }: { resetKey: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Load Cloudflare only when the form approaches the viewport (performance, and no third-party call for visitors who never reach a form).
    const start = () =>
      load()
        .then(() => {
          if (cancelled || !ref.current || !window.turnstile) return;
          id.current = window.turnstile.render(ref.current, {
            sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
            appearance: "interaction-only",
            theme: "auto",
          });
        })
        .catch(() => {});
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: "600px 0px" },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelled = true;
      if (id.current) window.turnstile?.remove(id.current);
      id.current = null;
    };
  }, [resetKey]);

  return <div ref={ref} className="min-h-px" />;
}
