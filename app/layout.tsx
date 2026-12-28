import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { ViewTransition, type ReactNode } from "react";
import { Analytics } from "@/components/consent/analytics";
import { Footer } from "@/components/layout/footer";
import { Header, type HeaderNav } from "@/components/layout/header";
import { Providers } from "@/components/layout/providers";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { JsonLd } from "@/components/ui/json-ld";
import { aboutMenu, cta, insightsMenu, primaryLinks, servicesMenu } from "@/config/nav";
import { CONSENTLY_ID, site } from "@/config/site";
import "./globals.css";

// Self-hosted at build time by next/font (no request to Google at runtime, so font-src 'self' holds).
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Credit Rating & Capital Markets Advisory`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: site.locale, siteName: site.name, url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  // Light-only: keeps the logo in its original colours on every device.
  colorScheme: "light",
  themeColor: "#fbfcfe",
};

const headerNav: HeaderNav = {
  about: aboutMenu,
  services: servicesMenu,
  insights: insightsMenu,
  links: primaryLinks,
  cta,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading headers makes every page dynamic, which per-request CSP nonces require.
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;
  const a = site.contact.address;

  // /admin shows visitors' personal data, so no third-party script (Consently, analytics) may load there.
  if (h.get("x-admin"))
    return (
      <html lang="en-IN" className={`${geist.variable} ${geistMono.variable}`}>
        <body className="min-h-dvh">
          <main id="main">{children}</main>
        </body>
      </html>
    );

  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Consently cookie banner. Must stay the first script in <head> so it can block others until consent. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- must run before any other script to block it */}
        <script
          src="https://www.consently.in/cdn/widget.js"
          data-consently-id={CONSENTLY_ID}
          nonce={nonce}
        />
      </head>
      <body className="grain flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 bg-ink px-4 py-3 text-bg transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Header nav={headerNav} />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            <ViewTransition default="page-swap">{children}</ViewTransition>
          </main>
          <Footer />
          <WhatsAppButton />
          <Analytics />
        </Providers>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${site.url}/#org`,
            name: site.name,
            url: site.url,
            email: site.contact.email,
            telephone: site.contact.phone.replace(/\s/g, ""),
            areaServed: "IN",
            address: {
              "@type": "PostalAddress",
              streetAddress: a.line1,
              addressLocality: a.city,
              addressRegion: a.region,
              postalCode: a.postalCode,
              addressCountry: a.country,
            },
          }}
        />
        {/* Consently DPDPA widget (Privacy Centre, data-rights requests). Placed last in <body> as Consently asks. */}
        <script
          defer
          src="https://www.consently.in/dpdpa-widget.js?v=1796122844510"
          data-dpdpa-widget-id="dpdpa_7cb45f52"
          nonce={nonce}
        />
      </body>
    </html>
  );
}
