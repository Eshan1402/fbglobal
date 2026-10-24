import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/sections/service-template";
import { JsonLd } from "@/components/ui/json-ld";
import { dpdpApproach, dpdpServices, getDpdpService } from "@/config/dpdp";
import { site } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => dpdpServices.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getDpdpService((await params).slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.tagline} ${s.summary}`,
    alternates: { canonical: `/dpdp/${s.slug}` },
    openGraph: {
      title: `${s.title} | ${site.name}`,
      description: s.summary,
      url: `/dpdp/${s.slug}`,
    },
  };
}

export default async function DpdpServicePage({ params }: Props) {
  const s = getDpdpService((await params).slug);
  if (!s) notFound();

  return (
    <>
      <ServiceTemplate
        crumbs={[
          { href: "/dpdp", label: "DPDP Services" },
          { href: `/dpdp/${s.slug}`, label: s.navTitle },
        ]}
        eyebrow="DPDP compliance"
        title={s.title}
        lead={s.summary}
        overview={[s.tagline]}
        offerings={s.offerings}
        audience={s.audience}
        process={dpdpApproach}
        related={s.related
          .map((r) => getDpdpService(r)!)
          .map((r) => ({ href: `/dpdp/${r.slug}`, title: r.navTitle, short: r.tagline }))}
        formService={`dpdp-${s.slug}`}
        extraLinks={s.links}
        titleName={`dpdp-${s.slug}`}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: "Data protection compliance",
          areaServed: { "@type": "Country", name: "India" },
          provider: { "@id": `${site.url}/#org` },
          url: `${site.url}/dpdp/${s.slug}`,
        }}
      />
    </>
  );
}
