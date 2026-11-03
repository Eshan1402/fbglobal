import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "on-band" | "on-band-outline";

// Pill buttons: 44px minimum target, press feedback via scale (transform only).
const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-spring)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-fill text-white shadow-[0_10px_30px_-12px_rgb(36_82_141/0.6),inset_0_1px_0_rgb(255_255_255/0.25)] hover:bg-accent-hover" /* white on fill 7.9:1, hover 10.6:1 */,
  secondary: "border border-line bg-raised/70 text-ink hover:border-accent hover:text-accent",
  "on-band": "bg-on-band text-band hover:bg-white",
  "on-band-outline":
    "border border-on-band/60 text-on-band hover:border-on-band hover:bg-on-band/10",
};

// sm is for the desktop nav bar only (HIG desktop minimum 28pt); md keeps the 44px touch target.
const sizes = {
  md: "min-h-12 px-6 py-3 text-base",
  sm: "min-h-9 px-4 py-1.5 text-[0.875rem]",
};

export const buttonClass = (
  variant: Variant = "primary",
  className?: string,
  size: keyof typeof sizes = "md",
) => cn(base, sizes[size], variants[variant], className);

/** Button-in-button trailing icon: its own circle that nudges diagonally on hover. */
const Arrow = ({ variant }: { variant: Variant }) => (
  <span
    aria-hidden
    className={cn(
      "-mr-2.5 grid size-8 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105",
      variant === "primary" ? "bg-white/15" : "bg-ink/5",
    )}
  >
    <ArrowUpRight strokeWidth={1.75} className="size-4" />
  </span>
);

const Chevron = () => (
  <ChevronRight
    aria-hidden
    strokeWidth={2}
    className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-0.5"
  />
);

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  size = "md",
  newTab = false,
  className,
  children,
}: {
  href: string;
  /** Opens off-site links (DPDP Edge) in a new tab, with a screen-reader note. */
  newTab?: boolean;
  variant?: Variant;
  arrow?: boolean;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={buttonClass(variant, className, size)}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      {arrow && <Arrow variant={variant} />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={buttonClass(variant, className)} {...props}>
      {children}
    </button>
  );
}

/** Apple-style text link: accent color, chevron that nudges on hover, underline on hover. */
export function TextLink({
  href,
  children,
  className,
  tone = "paper",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "band";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-0.5 text-[1.0625rem] underline-offset-4 hover:underline",
        tone === "band" ? "text-band-accent" : "text-accent",
        className,
      )}
    >
      {children}
      <Chevron />
    </Link>
  );
}
