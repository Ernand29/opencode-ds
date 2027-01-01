import * as React from "react";
import { cn } from "../lib/utils";

const tones = {
  neutral: "bg-surface-layer-02 text-content-muted border-border-base",
  accent: "bg-surface-accent/15 text-content-accent border-border-focus/30",
  success: "bg-state-success-bg text-state-success-fg border-state-success-border",
  warning: "bg-state-warning-bg text-state-warning-fg border-state-warning-border",
  danger: "bg-state-danger-bg text-state-danger-fg border-state-danger-border",
  info: "bg-state-info-bg text-state-info-fg border-state-info-border",
} as const;

export function Badge({ tone = "neutral", size = "sm", dot, className, children }: { tone?: keyof typeof tones; size?: "sm" | "md"; dot?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-sm border font-medium leading-none", size === "sm" ? "h-5 px-1.5 text-caption" : "h-6 px-2 text-body-sm", tones[tone], className)}>
      {dot ? <span className="size-1.5 rounded-pill bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
