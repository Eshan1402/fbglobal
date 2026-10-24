import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-grid min-h-[70dvh] content-center gap-y-10 py-24">
      <div className="col-span-full lg:col-span-6">
        <p className="font-mono text-sm text-muted tabular">404</p>
        <h1 className="mt-4 text-h1">This page isn&rsquo;t on our books.</h1>
        <p className="mt-6 max-w-[46ch] text-lead text-muted">
          The address may have changed when we moved to our new site. Most old pages now live under
          Services.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/services" variant="secondary" arrow={false}>
            View services
          </ButtonLink>
        </div>
      </div>
      <svg
        viewBox="0 0 400 240"
        aria-hidden
        className="col-span-full w-full max-w-md text-line lg:col-span-5 lg:col-start-8"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1="0" x2="400" y1={20 + i * 34} y2={20 + i * 34} />
        ))}
        <path d="M20 200 Q 120 40 200 140" className="stroke-ink" strokeWidth="2" />
        <path
          d="M200 140 L 230 170"
          className="stroke-signal"
          strokeWidth="2"
          strokeDasharray="4 6"
        />
        <circle cx="200" cy="140" r="5" className="fill-signal stroke-none" />
      </svg>
      <p className="col-span-full text-sm text-muted">
        Looking for something specific?{" "}
        <Link href="/contact" className="text-ink underline underline-offset-4">
          Contact us
        </Link>
        .
      </p>
    </section>
  );
}
