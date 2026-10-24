import { ButtonLink, TextLink } from "@/components/ui/button";
import { cta } from "@/config/nav";
import { site } from "@/config/site";

/** Closing call to action: centered, generous, on the FinBridge navy band. */
export function CtaBand({
  title = "Talk to us about your next rating, raise or listing.",
  href = cta.href,
  label = cta.label,
}: {
  title?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="px-3 pb-3 md:px-4 md:pb-4" data-no-print>
      <div className="tile bg-band px-[var(--margin)] py-20 text-center text-on-band md:py-28">
        <h2 className="mx-auto max-w-[22ch] text-h2">{title}</h2>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <ButtonLink href={href}>{label}</ButtonLink>
          <TextLink href={site.contact.phoneHref} tone="band">
            Call {site.contact.phone}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
