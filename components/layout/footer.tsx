import Link from "next/link";
import { ManageCookiesButton } from "@/components/consent/consently";
import { footerColumns } from "@/config/nav";
import { site } from "@/config/site";
import { ExternalMark, externalProps } from "./external";
import { Logo } from "./logo";

/** Apple-style footer: quiet surface, small but legible (14px) type, grouped link columns. */
export function Footer() {
  return (
    <footer data-site-footer className="bg-surface text-[0.875rem] text-muted">
      <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)] pt-14 pb-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <Logo height={48} />
          <ul aria-label="Follow FinBridge" className="flex gap-2">
            {site.social
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-full px-4 font-medium text-ink ring-1 ring-line transition-colors hover:bg-brand-blue hover:text-white"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-line pb-10 md:grid-cols-4 lg:grid-cols-5">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-semibold text-ink">{col.title}</p>
              <ul className="mt-3 grid gap-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      {...externalProps(l)}
                      className="inline-block py-1 transition-colors hover:text-ink hover:underline"
                    >
                      {l.label}
                      {l.external && <ExternalMark />}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <p className="font-semibold text-ink">Contact</p>
            <address className="mt-3 grid gap-3 not-italic">
              {site.offices.map((o) => (
                <span key={o.name}>
                  <span className="block text-ink">{o.name}</span>
                  {o.lines.join(", ")}
                </span>
              ))}
              <span>
                <a
                  href={site.contact.phoneHref}
                  className="inline-block hover:text-ink hover:underline"
                >
                  {site.contact.phone}
                </a>
                <br />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-block break-all hover:text-ink hover:underline"
                >
                  {site.contact.email}
                </a>
              </span>
              <span>{site.contact.hours}</span>
            </address>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <ManageCookiesButton className="self-start py-1 text-ink hover:underline md:self-auto" />
        </div>
      </div>
    </footer>
  );
}
