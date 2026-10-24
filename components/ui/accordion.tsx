"use client";

import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Accordion({
  items,
  type = "single",
  size = "md",
}: {
  items: { id: string; title: ReactNode; body: ReactNode }[];
  type?: "single" | "multiple";
  size?: "md" | "lg";
}) {
  const rootProps =
    type === "single"
      ? ({ type: "single", collapsible: true } as const)
      : ({ type: "multiple" } as const);
  return (
    <A.Root {...rootProps} className="border-t border-line">
      {items.map((item) => (
        <A.Item key={item.id} value={item.id} className="border-b border-line">
          <A.Header>
            <A.Trigger
              className={cn(
                "group flex w-full items-center justify-between gap-6 text-left text-ink transition-colors hover:text-accent",
                size === "lg"
                  ? "py-4 text-[1.75rem] font-semibold tracking-[-0.02em]"
                  : "py-5 text-[1.1875rem] font-semibold tracking-[-0.014em]",
              )}
            >
              {item.title}
              <Plus
                aria-hidden
                strokeWidth={1.75}
                className="size-5 shrink-0 text-muted transition-transform duration-300 ease-brand group-data-[state=open]:rotate-45"
              />
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-[collapse_220ms_var(--ease)] data-[state=open]:animate-[expand_320ms_var(--ease-out)]">
            <div className="max-w-[68ch] pb-6 text-muted">{item.body}</div>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
