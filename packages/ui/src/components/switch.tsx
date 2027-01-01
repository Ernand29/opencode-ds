"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export function Switch({ checked, defaultChecked = false, onCheckedChange, label, description, disabled, className }: { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; label?: string; description?: string; disabled?: boolean; className?: string }) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const on = checked ?? internal;
  const toggle = () => { if (disabled) return; if (checked === undefined) setInternal(!on); onCheckedChange?.(!on); };
  return (
    <label className={cn("flex cursor-pointer items-center justify-between gap-4", disabled && "cursor-not-allowed opacity-50", className)}>
      {label || description ? <span className="flex min-w-0 flex-col"><span className="text-body text-content-base">{label}</span>{description ? <span className="text-body-sm text-content-muted">{description}</span> : null}</span> : null}
      <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={toggle} className={cn("relative inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-pill border border-transparent p-0.5 outline-none transition-colors duration-[85ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:cursor-not-allowed", on ? "bg-surface-accent shadow-switch-on" : "bg-surface-layer-03 shadow-switch-off")}>
        <span data-motion="switch-thumb" className={cn("pointer-events-none block size-3 rounded-pill bg-content-contrast shadow-elements transition-transform duration-[85ms]", on ? "translate-x-3" : "translate-x-0")} />
      </button>
    </label>
  );
}
