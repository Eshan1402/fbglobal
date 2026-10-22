import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

/** Inner-page hero: ink band, offset title (cols 1–8), optional aside (cols 9–12). */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  aside,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: { href: string; label: string }[];
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-band text-on-band">
      <div className="container-grid gap-y-8 pt-10 pb-16 md:pt-14 md:pb-24">
        <Breadcrumbs items={crumbs} tone="band" />
        <div className="col-span-full lg:col-span-8">
          {eyebrow && <p className="label mb-5 text-band-accent">{eyebrow}</p>}
          <h1 className="text-h1">{title}</h1>
          {lead && <p className="mt-6 max-w-[56ch] text-lead text-on-band-muted">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="col-span-full self-end lg:col-span-4">{aside}</div>}
      </div>
    </section>
  );
}
