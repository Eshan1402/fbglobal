"use client";

import * as NM from "@radix-ui/react-navigation-menu";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/config/nav";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { Logo, logoLabel } from "./logo";
import { MobileNav } from "./mobile-nav";

export type MegaPillar = { id: string; number: string; title: string; summary: string; core?: boolean; links: NavLink[] };
export type HeaderNav = { about: NavLink[]; services: MegaPillar[]; dpdp: NavLink[]; links: NavLink[]; cta: NavLink };

const trigger =
  "group inline-flex h-11 items-center gap-1 rounded-xs px-3 text-[0.9375rem] text-ink transition-colors hover:text-accent data-[state=open]:text-accent";
const panel =
  "absolute top-0 left-0 w-auto data-[motion=from-end]:animate-[fade-in_250ms_var(--ease)] data-[motion=from-start]:animate-[fade-in_250ms_var(--ease)]";

function Chevron() {
  return <ChevronDown aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-300 ease-brand group-data-[state=open]:rotate-180" />;
}

function MenuLink({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <NM.Link asChild active={active}>
      <Link
        href={link.href}
        className="group/link block rounded-xs px-3 py-2.5 transition-colors hover:bg-accent-wash focus-visible:bg-accent-wash"
      >
        <span className="block text-[0.9375rem] font-medium text-ink group-hover/link:text-accent">{link.label}</span>
        {link.description && <span className="mt-0.5 block text-sm text-muted">{link.description}</span>}
      </Link>
    </NM.Link>
  );
}

export function Header({ nav }: { nav: HeaderNav }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  const core = nav.services.find((p) => p.core);
  const rest = nav.services.filter((p) => !p.core);

  return (
    <header data-site-header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-[6px] supports-[backdrop-filter]:bg-bg/85">
      <div className="mx-auto flex h-[var(--header-h)] max-w-[calc(var(--max)+2*var(--margin))] items-center justify-between gap-6 px-[var(--margin)]">
        <Link href="/" aria-label={logoLabel} className="text-ink">
          <Logo />
        </Link>

        <NM.Root aria-label="Main" className="relative hidden xl:block" delayDuration={120}>
          <NM.List className="flex items-center gap-0.5">
            <NM.Item>
              <NM.Trigger className={trigger}>
                About <Chevron />
              </NM.Trigger>
              <NM.Content className={panel}>
                <div className="w-[22rem] p-3">
                  {nav.about.map((l) => (
                    <MenuLink key={l.href} link={l} active={isActive(l.href)} />
                  ))}
                </div>
              </NM.Content>
            </NM.Item>

            <NM.Item>
              <NM.Trigger className={trigger}>
                Services <Chevron />
              </NM.Trigger>
              <NM.Content className={panel}>
                <div className="grid w-[min(64rem,calc(100vw-4rem))] grid-cols-12 gap-0">
                  {core && (
                    <div className="col-span-5 bg-band p-7 text-on-band">
                      <p className="label text-band-accent">
                        {core.number} · Core practice
                      </p>
                      <p className="mt-3 font-display text-h3 leading-tight">{core.title}</p>
                      <p className="mt-2 text-sm text-on-band-muted">{core.summary}</p>
                      <ul className="mt-5 grid gap-0.5">
                        {core.links.map((l) => (
                          <li key={l.href}>
                            <NM.Link asChild active={isActive(l.href)}>
                              <Link href={l.href} className="flex items-center justify-between rounded-xs px-2 py-2 text-[0.9375rem] transition-colors hover:bg-on-band/10 hover:text-band-accent">
                                {l.label}
                              </Link>
                            </NM.Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="col-span-7 grid gap-6 p-7">
                    {rest.map((p) => (
                      <div key={p.id}>
                        <p className="text-sm text-muted">
                          <span className="tabular mr-2 font-mono">{p.number}</span>
                          {p.title}
                        </p>
                        <ul className="mt-1.5 grid grid-cols-2 gap-x-4">
                          {p.links.map((l) => (
                            <li key={l.href}>
                              <NM.Link asChild active={isActive(l.href)}>
                                <Link href={l.href} className="block rounded-xs px-2 py-1.5 -mx-2 text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent">
                                  {l.label}
                                </Link>
                              </NM.Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <NM.Link asChild>
                      <Link href="/services" className="justify-self-start border-t border-line pt-4 text-sm font-medium text-ink hover:text-accent">
                        All services and how we work
                      </Link>
                    </NM.Link>
                  </div>
                </div>
              </NM.Content>
            </NM.Item>

            <NM.Item>
              <NM.Trigger className={trigger}>
                DPDP Services <Chevron />
              </NM.Trigger>
              <NM.Content className={panel}>
                <div className="grid w-[46rem] grid-cols-2 gap-1 p-3">
                  {nav.dpdp.map((l, i) => (
                    <div key={l.href} className={i === 0 ? "col-span-2 border-b border-line pb-1" : undefined}>
                      <MenuLink link={l} active={isActive(l.href)} />
                    </div>
                  ))}
                </div>
              </NM.Content>
            </NM.Item>

            {nav.links.map((l) => (
              <NM.Item key={l.href}>
                <NM.Link asChild active={isActive(l.href)}>
                  <Link href={l.href} className={cn(trigger, "data-[active]:text-accent")}>
                    {l.label}
                  </Link>
                </NM.Link>
              </NM.Item>
            ))}
          </NM.List>

          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
            <NM.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden border border-line bg-surface shadow-pop transition-[width,height] duration-300 ease-brand data-[state=closed]:animate-[fade-out_150ms_var(--ease)] data-[state=open]:animate-[fade-in_200ms_var(--ease)]" />
          </div>
        </NM.Root>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={nav.cta.href}>{nav.cta.label}</ButtonLink>
          </div>
          <MobileNav nav={nav} />
        </div>
      </div>
    </header>
  );
}
