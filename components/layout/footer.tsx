import Link from "next/link";
import { ManageCookiesButton } from "@/components/consent/consent-panel";
import { footerColumns } from "@/config/nav";
import { site } from "@/config/site";
import { Logo } from "./logo";

export function Footer() {
  const a = site.contact.address;
  return (
    <footer data-site-footer className="bg-band text-on-band">
      <div className="container-grid gap-y-12 py-16 md:py-24">
        <div className="col-span-full lg:col-span-4">
          <Logo />
          <address className="mt-6 text-sm leading-relaxed text-on-band-muted not-italic">
            {a.line1}
            <br />
            {a.city}, {a.region} {a.postalCode}
            <br />
            <a
              href={site.contact.phoneHref}
              className="mt-2 inline-block py-1.5 text-on-band hover:text-band-accent"
            >
              {site.contact.phone}
            </a>
            <br />
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-block py-1.5 break-all text-on-band hover:text-band-accent"
            >
              {site.contact.email}
            </a>
          </address>
        </div>
        <div className="col-span-full grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:col-span-8">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="label text-on-band-muted">{col.title}</p>
              <ul className="mt-4 grid gap-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-on-band transition-colors hover:text-band-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="col-span-full flex flex-col gap-4 border-t border-band-line pt-8 text-sm text-on-band-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <ManageCookiesButton className="self-start text-on-band underline underline-offset-4 hover:text-band-accent md:self-auto" />
        </div>
      </div>
    </footer>
  );
}
