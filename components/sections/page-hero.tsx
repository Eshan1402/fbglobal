import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { HeroText } from "@/components/ui/hero-text";

/** Inner-page hero: Apple product-page style. Large centered title on the page surface, eyebrow in accent. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  aside,
  children,
  titleName,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: { href: string; label: string }[];
  aside?: ReactNode;
  children?: ReactNode;
  /** Shared-element name: morphs this title from a matching link on the previous page. */
  titleName?: string;
}) {
  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)] pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <div className="mx-auto max-w-[56rem] px-[var(--margin)] pt-14 pb-16 text-center md:pt-20 md:pb-24">
        {eyebrow && <p className="label text-accent">{eyebrow}</p>}
        <HeroText as="h1" className="mt-3 text-h1" name={titleName}>
          {title}
        </HeroText>
        {lead && <p className="mx-auto mt-6 max-w-[42ch] text-lead text-muted">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
        {aside && <div className="mt-10">{aside}</div>}
      </div>
    </section>
  );
}
