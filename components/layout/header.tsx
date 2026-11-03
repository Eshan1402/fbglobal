"use client";

import * as NM from "@radix-ui/react-navigation-menu";
import { AnimatePresence, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import type { NavLink } from "@/config/nav";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { Logo, logoLabel } from "./logo";
import { ExternalMark, externalProps } from "./external";
import { MobileNav } from "./mobile-nav";

export type MegaPillar = {
  id: string;
  number: string;
  title: string;
  summary: string;
  core?: boolean;
  links: NavLink[];
};
export type HeaderNav = {
  about: NavLink[];
  services: MegaPillar[];
  insights: NavLink[];
  links: NavLink[];
  cta: NavLink;
};

const trigger =
  "inline-flex h-10 items-center rounded-full px-3.5 text-[0.9375rem] text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink data-[state=open]:bg-ink/5 data-[state=open]:text-ink data-[active]:text-ink";

/** Flyout links fade in on a short stagger (Apple global-nav pattern); --i is the item index. */
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
const itemIn =
  "motion-safe:animate-[nav-in_380ms_var(--ease-out)_both] motion-safe:[animation-delay:calc(var(--i)*22ms+60ms)]";

function FlyoutLink({
  link,
  i,
  size = "lg",
  active,
}: {
  link: NavLink;
  i: number;
  size?: "lg" | "sm";
  active: boolean;
}) {
  return (
    <li className={itemIn} style={stagger(i)}>
      <NM.Link asChild active={active}>
        <Link
          href={link.href}
          {...externalProps(link)}
          className={cn(
            "block rounded-lg py-1 text-ink transition-colors hover:text-accent data-[active]:text-accent",
            size === "lg"
              ? "text-[1.5rem] leading-tight font-semibold tracking-[-0.02em]"
              : "text-[0.9375rem] font-medium",
          )}
        >
          {link.label}
          {link.external && <ExternalMark />}
        </Link>
      </NM.Link>
    </li>
  );
}

function Column({
  heading,
  children,
  i,
}: {
  heading: string;
  children: React.ReactNode;
  i: number;
}) {
  return (
    <div>
      <p className={cn("mb-3 text-[0.8125rem] text-muted", itemIn)} style={stagger(i)}>
        {heading}
      </p>
      <ul className="grid gap-1.5">{children}</ul>
    </div>
  );
}

export function Header({ nav }: { nav: HeaderNav }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  const [open, setOpen] = useState("");
  const core = nav.services.find((p) => p.core);
  const rest = nav.services.filter((p) => !p.core);

  // Scroll edge effect: the hairline appears only once content scrolls beneath the bar.
  const { scrollY } = useScroll();
  const edge = useTransform(scrollY, [0, 24], [0, 1]);

  return (
    <>
      <header data-site-header className="sticky top-0 z-40 px-3 pt-3 md:px-4">
        {/* Floating glass island; its shadow appears only once content scrolls beneath it. */}
        <div className="relative mx-auto flex h-14 max-w-[calc(var(--max)+2*var(--margin))] items-center justify-between gap-6 rounded-full pr-2 pl-5 ring-1 ring-glass-line glass md:pl-6">
          <m.span
            aria-hidden
            className="absolute inset-0 -z-10 rounded-full shadow-pop"
            style={{ opacity: open ? 1 : edge }}
          />
          <Link href="/" aria-label={logoLabel} className="text-ink">
            <Logo priority height={28} />
          </Link>

          <NM.Root
            aria-label="Main"
            className="hidden xl:block"
            delayDuration={80}
            value={open}
            onValueChange={setOpen}
          >
            <NM.List className="flex items-center">
              <NM.Item value="about">
                <NM.Trigger className={trigger}>Who We Are</NM.Trigger>
                <NM.Content className="container-grid py-10">
                  <div className="col-span-5 col-start-2">
                    <Column heading="FinBridge Advisors" i={0}>
                      {nav.about.map((l, i) => (
                        <FlyoutLink key={l.href} link={l} i={i + 1} active={isActive(l.href)} />
                      ))}
                    </Column>
                  </div>
                </NM.Content>
              </NM.Item>

              <NM.Item value="services">
                <NM.Trigger className={trigger}>Our Expertise</NM.Trigger>
                <NM.Content className="container-grid gap-y-8 py-10">
                  {[...(core ? [core] : []), ...rest].map((p, c) => (
                    <div key={p.id} className={p.core ? "col-span-3 col-start-2" : "col-span-2"}>
                      <Column heading={p.core ? `${p.title}, our core practice` : p.title} i={c}>
                        {p.links.map((l, i) => (
                          <FlyoutLink
                            key={l.href + l.label}
                            link={l}
                            i={c + i + 1}
                            size="sm"
                            active={isActive(l.href)}
                          />
                        ))}
                      </Column>
                    </div>
                  ))}
                  <p
                    className={cn("col-span-10 col-start-2 border-t border-line pt-5", itemIn)}
                    style={stagger(8)}
                  >
                    <NM.Link asChild>
                      <Link
                        href="/services"
                        className="text-[0.9375rem] text-accent hover:underline"
                      >
                        All services, by practice
                      </Link>
                    </NM.Link>
                  </p>
                </NM.Content>
              </NM.Item>

              <NM.Item value="insights">
                <NM.Trigger className={trigger}>Insights</NM.Trigger>
                <NM.Content className="container-grid gap-y-8 py-10">
                  {[0, 1].map((c) => (
                    <div key={c} className={c ? "col-span-4" : "col-span-4 col-start-2"}>
                      <Column heading={c ? "Tools and events" : "Read"} i={c}>
                        {nav.insights
                          .filter((l) => !l.external)
                          .slice(c * 3, c * 3 + 3)
                          .map((l, i) => (
                            <FlyoutLink
                              key={l.href}
                              link={l}
                              i={c + i + 1}
                              active={isActive(l.href)}
                            />
                          ))}
                      </Column>
                    </div>
                  ))}
                  <ul className="col-span-10 col-start-2 border-t border-line pt-5">
                    {nav.insights
                      .filter((l) => l.external)
                      .map((l) => (
                        <FlyoutLink key={l.href} link={l} i={7} size="sm" active={false} />
                      ))}
                  </ul>
                </NM.Content>
              </NM.Item>

              {nav.links.map((l) => (
                <NM.Item key={l.href}>
                  <NM.Link asChild active={isActive(l.href)}>
                    <Link href={l.href} className={trigger}>
                      {l.label}
                    </Link>
                  </NM.Link>
                </NM.Item>
              ))}
            </NM.List>

            {/* Full-width flyout: height animates between menus, like Apple's global nav. */}
            <div className="absolute inset-x-0 top-full pt-2">
              <NM.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-[28px] shadow-pop ring-1 ring-glass-line glass transition-[height] duration-[420ms] ease-brand data-[state=closed]:animate-[fade-out_160ms_var(--ease)]" />
            </div>
          </NM.Root>

          <div className="flex items-center gap-1">
            <div className="hidden sm:block">
              <ButtonLink href={nav.cta.href} size="sm" arrow>
                {nav.cta.label}
              </ButtonLink>
            </div>
            <MobileNav nav={nav} />
          </div>
        </div>
      </header>

      {/* Page behind an open flyout dims and blurs, keeping focus on the menu. */}
      <AnimatePresence>
        {open && (
          <m.div
            aria-hidden
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={() => setOpen("")}
          />
        )}
      </AnimatePresence>
    </>
  );
}
