import { ButtonLink } from "@/components/ui/button";
import { cta } from "@/config/nav";
import { site } from "@/config/site";

export function CtaBand({ title = "Talk to us about your next rating, raise or listing.", href = cta.href, label = cta.label }: { title?: string; href?: string; label?: string }) {
  return (
    <section className="bg-band text-on-band" data-no-print>
      <div className="container-grid gap-y-8 py-20 md:py-28">
        <h2 className="col-span-full text-h2 lg:col-span-7">{title}</h2>
        <div className="col-span-full flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:justify-end">
          <ButtonLink href={href} variant="on-band" className="self-start">
            {label}
          </ButtonLink>
          <p className="text-sm text-on-band-muted">
            Or call{" "}
            <a href={site.contact.phoneHref} className="text-on-band underline-offset-4 hover:underline">
              {site.contact.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
