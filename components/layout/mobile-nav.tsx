"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import type { HeaderNav } from "./header";
import { Logo } from "./logo";

export function MobileNav({ nav }: { nav: HeaderNav }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const list = (links: { href: string; label: string }[]) => (
    <ul className="grid gap-0.5">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
            className="block py-2 text-ink hover:text-accent aria-[current=page]:text-accent"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="grid size-11 place-items-center rounded-xs text-ink hover:bg-accent-wash xl:hidden"
        aria-label="Open menu"
      >
        <Menu strokeWidth={1.5} className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-bg px-[var(--margin)] pb-10 data-[state=open]:animate-[fade-in_200ms_var(--ease)]">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <Logo />
            <Dialog.Close
              className="grid size-11 place-items-center rounded-xs hover:bg-accent-wash"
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
            <Accordion
              type="multiple"
              items={[
                { id: "about", title: "About", body: list(nav.about) },
                {
                  id: "services",
                  title: "Services",
                  body: (
                    <div className="grid gap-5">
                      {nav.services.map((p) => (
                        <div key={p.id}>
                          <p className="label text-muted">
                            {p.number} {p.title}
                          </p>
                          {list(p.links)}
                        </div>
                      ))}
                      {list([{ href: "/services", label: "All services" }])}
                    </div>
                  ),
                },
                { id: "dpdp", title: "DPDP Services", body: list(nav.dpdp) },
              ]}
            />
            <ul className="mt-2 grid">
              {nav.links.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link
                    href={l.href}
                    className="block py-5 text-[1.0625rem] font-medium text-ink hover:text-accent"
                  >
                    {l.label}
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
