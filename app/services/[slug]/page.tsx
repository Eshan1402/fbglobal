import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RatingScale } from "@/components/motifs/rating-scale";
import { ServiceTemplate } from "@/components/sections/service-template";
import { JsonLd } from "@/components/ui/json-ld";
import { getService, pillars, process, services } from "@/config/services";
import { site } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      title: `${s.title} | ${site.name}`,
      description: s.summary,
      url: `/services/${s.slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const pillar = pillars.find((p) => p.id === s.pillar)!;

  return (
    <>
      <ServiceTemplate
        crumbs={[
          { href: "/services", label: "Our Expertise" },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
        eyebrow={pillar.title}
        title={s.title}
        lead={s.summary}
        overview={s.overview}
        offerings={s.offerings}
        audience={s.audience}
        process={process}
        related={s.related
          .map((r) => getService(r)!)
          .map((r) => ({ href: `/services/${r.slug}`, title: r.title, short: r.short }))}
        formService={s.slug}
        titleName={`svc-${s.slug}`}
        feature={
          s.slug === "credit-rating-advisory" ? (
            <section aria-labelledby="scale-h" className="border-t border-line py-16 md:py-24">
              <h2 id="scale-h" className="text-h2">
                Where the rating can move
              </h2>
              <p className="mt-4 max-w-[60ch] text-muted">
                A rating reflects the information an agency has and how clearly it is presented.
                Preparation is the part you control.
              </p>
              <div className="mt-14 grid">
                <RatingScale />
              </div>
            </section>
          ) : undefined
        }
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          areaServed: { "@type": "Country", name: "India" },
          provider: { "@id": `${site.url}/#org` },
          url: `${site.url}/services/${s.slug}`,
        }}
      />
    </>
  );
}
