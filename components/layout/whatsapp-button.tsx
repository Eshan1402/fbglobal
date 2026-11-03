import { MessageCircle } from "lucide-react";
import { site } from "@/config/site";

/** Floating WhatsApp link on every page. A plain link: nothing loads from WhatsApp until it is tapped. */
export function WhatsAppButton() {
  return (
    <a
      href={site.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      data-no-print
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#075e54] pr-5 pl-4 text-[0.9375rem] font-medium text-white shadow-pop transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:scale-[0.98] md:right-6 md:bottom-6"
    >
      {/* WhatsApp's dark teal: white text on it is 7.4:1. */}
      <MessageCircle aria-hidden strokeWidth={1.75} className="size-5" />
      <span className="max-sm:sr-only">WhatsApp</span>
    </a>
  );
}
