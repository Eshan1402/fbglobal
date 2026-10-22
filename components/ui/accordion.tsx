"use client";

import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

export function Accordion({ items, type = "single" }: { items: { id: string; title: ReactNode; body: ReactNode }[]; type?: "single" | "multiple" }) {
  const rootProps = type === "single" ? ({ type: "single", collapsible: true } as const) : ({ type: "multiple" } as const);
  return (
    <A.Root {...rootProps} className="border-t border-line">
      {items.map((item) => (
        <A.Item key={item.id} value={item.id} className="border-b border-line">
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium text-ink transition-colors hover:text-accent">
              {item.title}
              <Plus aria-hidden strokeWidth={1.5} className="size-5 shrink-0 transition-transform duration-300 ease-brand group-data-[state=open]:rotate-45" />
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-[collapse_200ms_var(--ease)] data-[state=open]:animate-[expand_280ms_var(--ease)]">
            <div className="max-w-[68ch] pb-6 text-muted">{item.body}</div>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
