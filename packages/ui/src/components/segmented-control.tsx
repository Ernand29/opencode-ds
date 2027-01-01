"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type SegmentOption = { value: string; label: string };
export function SegmentedControl({ options, value, defaultValue, onValueChange, size = "md", className }: { options: SegmentOption[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; size?: "sm" | "md"; className?: string }) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? internal;
  const select = (v: string) => { if (value === undefined) setInternal(v); onValueChange?.(v); };
  return (
    <div role="tablist" className={cn("inline-flex items-center gap-0.5 rounded-md border border-border-muted bg-surface-layer-02 p-0.5", className)}>
      {options.map((o) => {
        const active = current === o.value;
        return (
          <button key={o.value} type="button" role="tab" aria-selected={active} onClick={() => select(o.value)} className={cn("inline-flex cursor-pointer items-center justify-center rounded-sm px-2 font-medium outline-none transition-colors duration-[85ms] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus", size === "sm" ? "h-5 text-caption" : "h-6 text-body-sm", active ? "bg-surface-layer-01 text-content-base shadow-elements" : "text-content-muted hover:text-content-base")}>{o.label}</button>
        );
      })}
    </div>
  );
}
