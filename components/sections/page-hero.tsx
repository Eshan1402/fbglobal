import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { HeroText } from "@/components/ui/hero-text";
import { Aurora } from "@/components/motion/aurora";
import { Terrain } from "@/components/motion/terrain";

/** Inner-page hero: left-aligned title over a soft drifting aurora, eyebrow in accent. */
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
    <section className="relative isolate -mt-[var(--header-h)] overflow-hidden">
      <Aurora variant="soft" parallax />
      <Terrain
        horizon={0.5}
        strength={0.6}
        className="max-lg:opacity-40 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.15)_0%,rgb(0_0_0/0.15)_40%,#000_70%)]"
      />
      <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)] pt-[calc(var(--header-h)+1.5rem)]">
        <Breadcrumbs items={crumbs} />
      </div>
      <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)] pt-14 pb-16 md:pt-20 md:pb-24">
        {eyebrow && (
          <p className="inline-flex rounded-full border border-glass-line bg-raised/70 px-4 py-1.5 text-[0.875rem] font-medium text-ink">
            {eyebrow}
          </p>
        )}
        <HeroText as="h1" className="mt-5 max-w-[20ch] text-h1" name={titleName}>
          {title}
        </HeroText>
        {lead && <p className="mt-6 max-w-[52ch] text-lead text-muted">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        {aside && <div className="mt-10">{aside}</div>}
      </div>
    </section>
  );
}
