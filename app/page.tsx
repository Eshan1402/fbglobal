import Link from "next/link";
import { BridgeArc } from "@/components/motifs/bridge-arc";
import { DpdpTimeline } from "@/components/motifs/dpdp-timeline";
import { ProcessTimeline } from "@/components/motifs/process-timeline";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { about } from "@/config/about";
import { industryGroups } from "@/config/industries";
import { pillars, process, servicesByPillar } from "@/config/services";
import { site } from "@/config/site";

export default function HomePage() {
  const core = pillars.find((p) => p.core)!;
  const others = pillars.filter((p) => !p.core);

  return (
    <>
      {/* Hero: split ledger. Ink half carries the message, paper half the drawn motif. */}
      <section className="grid lg:min-h-[calc(100dvh-var(--header-h))] lg:grid-cols-12">
        <div className="flex flex-col justify-end bg-band px-[var(--margin)] pt-16 pb-14 text-on-band lg:col-span-7 lg:pt-24 lg:pb-20">
          <div className="max-w-[44rem] lg:ml-auto lg:w-full lg:pr-12">
            <p className="label text-band-accent">Credit rating &amp; capital markets advisory</p>
            <h1 className="mt-6 text-[clamp(2.375rem,1.7rem+2.6vw,3.75rem)] leading-[1.06] tracking-[-0.02em]">
              Prepared for the rating.
              <br />
              Ready for the capital.
            </h1>
            <p className="mt-6 max-w-[42ch] text-lead text-on-band-muted">
              Advisory for medium and large enterprises across India: credit ratings, fund raising, IPOs, assurance and risk.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="on-band">
                Book a Consultation
              </ButtonLink>
              <ButtonLink href="/services" variant="on-band-outline" arrow={false}>
                Our services
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="flex items-center bg-bg px-[var(--margin)] py-12 lg:col-span-5 lg:py-16 lg:pl-12">
          <div className="mx-auto w-full max-w-[34rem]">
            <BridgeArc />
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="container-grid gap-y-10 py-24 md:py-36">
        <h2 className="col-span-full text-h2 lg:col-span-5">A firm built around how lenders and rating agencies read a business.</h2>
        <div className="col-span-full grid gap-5 text-lead text-muted lg:col-span-5 lg:col-start-7">
          <p className="text-ink">{about.intro}</p>
          <p>{about.body[0]}</p>
          <TextLink href="/about" className="mt-2 justify-self-start text-body">
            About the firm
          </TextLink>
        </div>
        <dl className="col-span-full mt-6 grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4 lg:col-span-10 lg:col-start-3">
          {about.disciplines.map((d) => (
            <div key={d} className="bg-bg py-6 pr-4">
              <dt className="sr-only">Discipline</dt>
              <dd className="font-display text-[1.375rem] leading-tight md:pl-4">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services: core pillar dominant */}
      <section className="container-grid gap-y-6 pb-24 md:pb-36" aria-labelledby="services-h">
        <div className="col-span-full mb-6 flex items-end justify-between gap-6">
          <h2 id="services-h" className="text-h2">
            What we do
          </h2>
          <div className="hidden shrink-0 md:block">
            <TextLink href="/services">All services</TextLink>
          </div>
        </div>

        <div className="col-span-full bg-band p-8 text-on-band md:p-12 lg:col-span-7">
          <p className="tabular font-mono text-sm text-band-accent">{core.number}</p>
          <h3 className="mt-4 font-display text-h2">{core.title}</h3>
          <p className="mt-4 max-w-[46ch] text-on-band-muted">{core.summary}</p>
          <ul className="mt-10 border-t border-band-line">
            {servicesByPillar(core.id).map((s) => (
              <li key={s.slug} className="border-b border-band-line">
                <Link href={`/services/${s.slug}`} className="group flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-band-accent">
                  <span className="text-[1.0625rem] font-medium">{s.title}</span>
                  <span className="hidden text-right text-sm text-on-band-muted md:block">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="col-span-full grid gap-px bg-line lg:col-span-5" step={0.08}>
          {others.map((p) => (
            <RevealItem key={p.id} className="bg-bg p-8 md:p-10">
              <p className="tabular font-mono text-sm text-muted">{p.number}</p>
              <h3 className="mt-3 font-display text-h3">{p.title}</h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {servicesByPillar(p.id).map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                    {s.title}
                  </Link>
                ))}
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* Process */}
      <section className="bg-accent-wash">
        <div className="container-grid gap-y-14 py-24 md:py-32">
          <div className="col-span-full lg:col-span-6">
            <h2 className="text-h2">How we work</h2>
            <p className="mt-4 max-w-[52ch] text-lead text-muted">The same four stages on every mandate, whether it is a rating, a raise or an audit.</p>
          </div>
          <ProcessTimeline steps={process} />
        </div>
      </section>

      {/* DPDP */}
      <section className="container-grid gap-y-12 py-24 md:py-36">
        <div className="col-span-full lg:col-span-5">
          <p className="label text-accent">New · DPDP Act, 2023</p>
          <h2 className="mt-5 text-h2">India&rsquo;s data protection deadlines are set. Most organisations are not ready.</h2>
          <p className="mt-6 max-w-[48ch] text-muted">
            We help organisations map their personal data, fix consent and notices, secure what they hold, and stay audit-ready.
          </p>
          <TextLink href="/dpdp" className="mt-8">
            DPDP compliance services
          </TextLink>
        </div>
        <div className="col-span-full self-end lg:col-span-6 lg:col-start-7">
          <DpdpTimeline compact />
        </div>
      </section>

      {/* Industries */}
      <section className="border-t border-line">
        <div className="container-grid gap-y-10 py-24 md:py-32">
          <h2 className="col-span-full text-h2 lg:col-span-4">Sectors we work in</h2>
          <div className="col-span-full grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {industryGroups.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm font-medium text-muted">{g.title}</h3>
                <p className="mt-3 font-display text-[1.375rem] leading-snug">{g.items.join(", ")}</p>
              </div>
            ))}
            <TextLink href="/industries" className="sm:col-span-2">
              Industries
            </TextLink>
          </div>
        </div>
      </section>

      <CtaBand title={`Based in ${site.contact.address.city}. Working with enterprises across India.`} />
    </>
  );
}
