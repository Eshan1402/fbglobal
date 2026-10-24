import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "on-band" | "on-band-outline";

// Apple-style pill buttons: 44px minimum target, subtle press feedback only (HIG motion.md: avoid motion on frequent interactions).
const base =
  "group inline-flex items-center justify-center gap-1.5 rounded-full font-normal tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-brand active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent-fill text-white hover:bg-[#0055b3]" /* fill 5.57:1, hover 7.2:1 with white */,
  secondary: "border border-accent text-accent hover:bg-accent hover:text-white",
  "on-band": "bg-on-band text-band hover:bg-white",
  "on-band-outline":
    "border border-on-band/60 text-on-band hover:border-on-band hover:bg-on-band/10",
};

// sm is for the desktop nav bar only (HIG desktop minimum 28pt); md keeps the 44px touch target.
const sizes = {
  md: "min-h-11 px-5 py-2.5 text-[1.0625rem]",
  sm: "min-h-8 px-3.5 py-1 text-[0.875rem]",
};

export const buttonClass = (
  variant: Variant = "primary",
  className?: string,
  size: keyof typeof sizes = "md",
) => cn(base, sizes[size], variants[variant], className);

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
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className, size)}>
      {children}
      {arrow && <Chevron />}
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
