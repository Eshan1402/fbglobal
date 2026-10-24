import { Aurora } from "@/components/motion/aurora";
import { ButtonLink } from "@/components/ui/button";
import { cta } from "@/config/nav";
import { site } from "@/config/site";

/** Closing call to action: the page's loudest moment, white type on the live brand gradient. */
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
      <div className="relative tile isolate px-[var(--margin)] py-24 text-center text-white brand-gradient md:py-36">
        <Aurora variant="band" className="opacity-60" />
        <h2 className="mx-auto max-w-[20ch] text-h1">{title}</h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={href} variant="on-band" arrow>
            {label}
          </ButtonLink>
          <ButtonLink href={site.contact.phoneHref} variant="on-band-outline">
            Call {site.contact.phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
