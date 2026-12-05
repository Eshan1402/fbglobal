"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { ExternalMark, externalProps } from "./external";
import type { HeaderNav } from "./header";
import type { NavLink } from "@/config/nav";
import { Logo } from "./logo";

const itemIn =
  "motion-safe:animate-[nav-in_380ms_var(--ease-out)_both] motion-safe:[animation-delay:calc(var(--i)*35ms+80ms)]";

export function MobileNav({ nav }: { nav: HeaderNav }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const list = (links: NavLink[]) => (
    <ul className="grid gap-0.5">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            {...externalProps(l)}
            aria-current={pathname === l.href ? "page" : undefined}
            className="block py-2 text-[1.0625rem] text-ink hover:text-highlight-ink aria-[current=page]:text-highlight-ink"
          >
            {l.label}
            {l.external && <ExternalMark />}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-surface min-[1360px]:hidden"
        aria-label="Open menu"
      >
        <Menu strokeWidth={1.5} className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto px-[var(--margin)] pb-10 glass data-[state=open]:animate-[fade-in_240ms_var(--ease)]">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <Logo height={40} />
            <Dialog.Close
              className="grid size-11 place-items-center rounded-full hover:bg-surface"
              aria-label="Close menu"
            >
              <X strokeWidth={1.5} className="size-6" />
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <nav
            aria-label="Main"
            className="mt-4"
            onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          >
            <div className={itemIn} style={{ "--i": 0 } as CSSProperties}>
              <Accordion
                type="multiple"
                size="lg"
                items={[
                  { id: "about", title: "Who We Are", body: list(nav.about) },
                  {
                    id: "services",
                    title: "Services",
                    body: (
                      <div className="grid gap-5">
                        {nav.services.map((p) => (
                          <div key={p.id}>
                            <p className="text-[0.8125rem] text-muted">{p.title}</p>
                            {list(p.links)}
                          </div>
                        ))}
                        {list([{ href: "/services", label: "All services, by practice" }])}
                      </div>
                    ),
                  },
                  { id: "insights", title: "Insights", body: list(nav.insights) },
                ]}
              />
            </div>
            <ul className="grid">
              {nav.links.map((l, i) => (
                <li
                  key={l.href}
                  className={`border-b border-line ${itemIn}`}
                  style={{ "--i": i + 1 } as CSSProperties}
                >
                  <Link
                    href={l.href}
                    {...externalProps(l)}
                    className={`block py-4 text-[1.75rem] font-semibold tracking-[-0.02em] hover:text-accent ${l.external ? "text-accent" : "text-ink"}`}
                  >
                    {l.label}
                    {l.external && <ExternalMark />}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href={nav.cta.href} className="mt-8 w-full">
              {nav.cta.label}
            </ButtonLink>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
