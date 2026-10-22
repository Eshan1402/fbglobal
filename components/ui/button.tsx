import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "on-band" | "on-band-outline";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-xs px-5 py-2.5 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-brand active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:bg-ink/88",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-bg",
  "on-band": "bg-on-band text-band hover:bg-band-accent",
  "on-band-outline": "border border-on-band/50 text-on-band hover:border-on-band hover:bg-on-band/8",
};

export const buttonClass = (variant: Variant = "primary", className?: string) => cn(base, variants[variant], className);

const Arrow = () => (
  <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
);

export function ButtonLink({
  href,
  variant = "primary",
  arrow = true,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({ variant = "primary", className, children, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={buttonClass(variant, className)} {...props}>
      {children}
    </button>
  );
}

/** Text link with an underline that slides in. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 font-medium text-ink [background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] pb-0.5 transition-[background-size] duration-300 ease-brand hover:[background-size:100%_1px]",
        className,
      )}
    >
      {children}
      <Arrow />
    </Link>
  );
}
