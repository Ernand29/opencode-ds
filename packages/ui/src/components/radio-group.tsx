"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type RadioOption = { value: string; label: string; description?: string; disabled?: boolean };

export function RadioGroup({ options, value, defaultValue, onValueChange, label, className }: { options: RadioOption[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; label?: string; className?: string }) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const selected = value ?? internal;
  const select = (v: string) => { if (value === undefined) setInternal(v); onValueChange?.(v); };
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-col gap-2", className)}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={selected === o.value} disabled={o.disabled} onClick={() => select(o.value)} className={cn("group flex cursor-pointer items-start gap-2.5 text-left outline-none disabled:cursor-not-allowed disabled:opacity-50", className)}>
          <span className={cn("mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-pill border transition-colors duration-[85ms] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-border-focus", selected === o.value ? "border-surface-accent" : "border-border-strong bg-surface-layer-01")}>
            {selected === o.value ? <span className="size-2 rounded-pill bg-surface-accent" /> : null}
          </span>
          <span className="flex min-w-0 flex-col"><span className="text-body text-content-base">{o.label}</span>{o.description ? <span className="text-body-sm text-content-muted">{o.description}</span> : null}</span>
        </button>
      ))}
    </div>
  );
}
