import * as React from "react";
import { cn } from "../lib/utils";

const tones = { accent: "bg-surface-accent", success: "bg-state-success-fg", warning: "bg-state-warning-fg", danger: "bg-state-danger-fg", neutral: "bg-content-muted" } as const;

export function Progress({ value, max = 100, tone = "accent", size = "md", label, className }: { value: number; max?: number; tone?: keyof typeof tones; size?: "sm" | "md" | "lg"; label?: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} className={cn("w-full overflow-hidden rounded-pill bg-surface-layer-03", size === "sm" ? "h-1" : size === "lg" ? "h-2.5" : "h-1.5", className)}>
      <div className={cn("h-full rounded-pill transition-[width] duration-300 ease-out", tones[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}
