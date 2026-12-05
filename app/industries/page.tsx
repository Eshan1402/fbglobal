import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { industries, industryGroups } from "@/config/industries";

// One photo and tint per industry group, in config order. [PLACEHOLDER: sector photographs]
const groupArt = [
  { image: "/sectors/manufacturing.jpg", tint: "#d55432" },
  { image: "/sectors/energy.jpg", tint: "#d98a0b" },
  { image: "/sectors/finance.jpg", tint: "#31518b" },
  { image: "/sectors/consumer.jpg", tint: "#c2306b" },
  { image: "/sectors/healthcare.jpg", tint: "#0f8b8d" },
  { image: "/sectors/technology.jpg", tint: "#6b46c1" },
  { image: "/sectors/public.jpg", tint: "#3d5a80" },
];

export const metadata: Metadata = {
  title: "Industries",
  description: industries.brief,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title={industries.headline}
        lead={industries.tagline}
        crumbs={[{ href: "/industries", label: "Industries" }]}
      >
        <p className="text-muted">{industries.brief}</p>
      </PageHero>
      {/* Each group: a ghost number and title, then its sectors as compact one-line rows (no boxes). */}
      <div className="container-grid pb-12 md:pb-20">
        {industryGroups.map((g, i) => {
          const art = groupArt[i % groupArt.length]!;
          return (
            <section
              key={g.title}
              aria-labelledby={`ind-${i}`}
              style={{ "--tint": art.tint } as CSSProperties}
              className="group/sec col-span-full grid gap-y-6 border-t border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-x-[var(--gutter)]"
            >
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:self-start">
                <p
                  aria-hidden
                  className="text-[clamp(2.5rem,2rem+2.5vw,4.5rem)] leading-none font-semibold tracking-[-0.045em] text-line tabular transition-colors duration-500 group-hover/sec:text-[var(--tint)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`ind-${i}`} className="mt-4 max-w-[16ch] text-h3">
                  {g.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{g.items.length} sectors</p>
              </div>
              <Reveal
                as="ul"
                className={`lg:col-span-8 lg:col-start-5 ${g.items.length <= 2 ? "lg:self-center" : ""}`}
                step={0.06}
              >
                {g.items.map((it) => (
                  <RevealItem
                    as="li"
                    key={it.name}
                    className="group relative isolate grid gap-0.5 border-b border-line px-4 py-3 md:grid-cols-[auto_1fr] md:items-baseline md:gap-6 md:px-5"
                  >
                    {/* Hover: the group's photo under a tinted wash fades in behind the row. */}
                    <span
                      aria-hidden
                      className="absolute inset-0 -z-10 overflow-hidden rounded-[14px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    >
                      <Image
                        src={art.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 66vw, 100vw"
                        className="scale-110 object-cover grayscale transition-transform duration-[1.2s] ease-brand group-hover:scale-100"
                      />
                      <span className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--tint)_88%,transparent),rgb(8_10_11/0.55))]" />
                    </span>
                    <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 group-hover:text-white">
                      {it.name}
                    </h3>
                    <p className="text-[0.875rem] text-muted transition-[color,translate] duration-500 ease-brand group-hover:text-white/85 md:truncate md:text-right md:group-hover:-translate-x-1.5">
                      {it.line}
                    </p>
                  </RevealItem>
                ))}
              </Reveal>
            </section>
          );
        })}
      </div>
      <CtaBand title="The best decisions start with the right conversation." />
    </>
  );
}
