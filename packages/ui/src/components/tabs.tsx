"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type TabItem = { value: string; label: string; badge?: React.ReactNode };
export function Tabs({ items, value, defaultValue, onValueChange, className }: { items: TabItem[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; className?: string }) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value ?? "");
  const current = value ?? internal;
  const select = (v: string) => { if (value === undefined) setInternal(v); onValueChange?.(v); };
  return (
    <div role="tablist" className={cn("flex items-center gap-1 border-b border-border-muted", className)}>
      {items.map((item) => {
        const active = current === item.value;
        return (
          <button key={item.value} type="button" role="tab" aria-selected={active} onClick={() => select(item.value)} className={cn("-mb-px inline-flex h-8 cursor-pointer items-center gap-1.5 border-b-2 px-2 text-label outline-none transition-colors duration-[85ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus", active ? "border-content-base text-content-base" : "border-transparent text-content-muted hover:text-content-base")}>
            {item.label}
            {item.badge ? <span className="rounded-sm bg-surface-layer-02 px-1 text-caption text-content-muted">{item.badge}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
