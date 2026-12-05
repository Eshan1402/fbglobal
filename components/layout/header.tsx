"use client";

import * as NM from "@radix-ui/react-navigation-menu";
import { AnimatePresence, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import type { NavLink } from "@/config/nav";
import { site } from "@/config/site";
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
  "inline-flex h-10 items-center rounded-full px-3 text-[0.9375rem] whitespace-nowrap text-ink/80 transition-colors hover:bg-accent/5 hover:text-accent data-[state=open]:bg-accent/5 data-[state=open]:text-accent data-[active]:text-accent";

/** Brand marks (lucide dropped brand icons), 24px viewBox, keyed by site.social label. */
const socialIcons: Record<string, string> = {
  LinkedIn:
    "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  Instagram:
    "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.14.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.77.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.14-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.77.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.14-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
  Facebook:
    "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
};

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
            "block rounded-lg py-1 text-ink transition-colors hover:text-highlight-ink focus-visible:text-highlight-ink data-[active]:text-highlight-ink",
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

  const linkItem = (l: NavLink) => (
    <NM.Item key={l.href}>
      <NM.Link asChild active={isActive(l.href)}>
        <Link
          href={l.href}
          {...externalProps(l)}
          className={cn(
            trigger,
            l.external &&
              "bg-accent/10 font-medium text-accent hover:bg-accent/15 hover:text-accent",
          )}
        >
          {l.label}
          {l.external && <ExternalMark />}
        </Link>
      </NM.Link>
    </NM.Item>
  );

  return (
    <>
      <header data-site-header className="sticky top-0 z-40 px-3 pt-3 md:px-4">
        {/* Floating glass island; its shadow appears only once content scrolls beneath it. */}
        <div className="relative mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 rounded-full pr-2 pl-5 ring-1 ring-glass-line glass md:pl-6">
          <m.span
            aria-hidden
            className="absolute inset-0 -z-10 rounded-full shadow-pop"
            style={{ opacity: open ? 1 : edge }}
          />
          <Link href="/" aria-label={logoLabel} className="shrink-0 text-ink">
            <Logo priority height={40} />
          </Link>

          <NM.Root
            aria-label="Main"
            className="hidden min-[1360px]:block"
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
                <NM.Trigger className={trigger}>Services</NM.Trigger>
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
                        className="text-[0.9375rem] text-accent hover:text-highlight-ink hover:underline"
                      >
                        All services, by practice
                      </Link>
                    </NM.Link>
                  </p>
                </NM.Content>
              </NM.Item>

              {nav.links.slice(0, 1).map(linkItem)}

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

              {nav.links.slice(1).map(linkItem)}
            </NM.List>

            {/* Full-width flyout: height animates between menus, like Apple's global nav. */}
            <div className="absolute inset-x-0 top-full pt-2">
              <NM.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-[28px] shadow-pop ring-1 ring-glass-line glass transition-[height] duration-[420ms] ease-brand data-[state=closed]:animate-[fade-out_160ms_var(--ease)]" />
            </div>
          </NM.Root>

          <div className="flex items-center gap-1">
            {site.social
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${s.label} (opens in a new tab)`}
                  className="grid size-10 place-items-center rounded-full text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
                    <path d={socialIcons[s.label]} />
                  </svg>
                </a>
              ))}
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
