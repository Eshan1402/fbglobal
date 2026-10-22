import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";
import { Analytics } from "@/components/consent/analytics";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { ConsentPanel } from "@/components/consent/consent-panel";
import { Footer } from "@/components/layout/footer";
import { Header, type HeaderNav } from "@/components/layout/header";
import { Providers } from "@/components/layout/providers";
import { JsonLd } from "@/components/ui/json-ld";
import { aboutMenu, cta, dpdpMenu, primaryLinks, servicesMenu } from "@/config/nav";
import { site } from "@/config/site";
import { CONSENT_COOKIE, parseConsent } from "@/lib/consent";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-newsreader",
  display: "optional",
}); // no late swap of large display text (LCP)
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1320" },
  ],
};

const headerNav: HeaderNav = {
  about: aboutMenu,
  services: servicesMenu,
  dpdp: dpdpMenu,
  links: primaryLinks,
  cta,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading headers makes every page dynamic, which per-request CSP nonces require.
  await headers();
  const consent = parseConsent((await cookies()).get(CONSENT_COOKIE)?.value);
  const a = site.contact.address;

  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 bg-ink px-4 py-3 text-bg transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Providers consent={consent}>
          <Header nav={headerNav} />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <ConsentBanner />
          <ConsentPanel />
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
      </body>
    </html>
  );
}
