import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Display heading with a transform-only rise (no opacity, so LCP is not delayed).
 * `name` turns it into a shared element that morphs from a same-named link on the previous page.
 */
export function HeroText({
  as: Tag = "h1",
  className,
  name,
  children,
}: {
  as?: "h1" | "h2" | "p";
  className?: string;
  name?: string;
  children: ReactNode;
}) {
  const el = (
    <Tag className={cn("motion-safe:animate-[hero-rise_900ms_var(--ease-out)_both]", className)}>
      {children}
    </Tag>
  );
  return name ? (
    <ViewTransition name={name} share="morph" default="none">
      {el}
    </ViewTransition>
  ) : (
    el
  );
}

/** Wrap a link label so it morphs into the destination page title (pair with HeroText `name`). */
export function SharedTitle({
  name,
  children,
  className,
}: {
  name: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      <span className={cn("inline-block", className)}>{children}</span>
    </ViewTransition>
  );
}
