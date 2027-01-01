import * as React from "react";
import { cn } from "../lib/utils";

export function Kbd({ className, children }: { className?: string; children: React.ReactNode }) {
  return <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border-base bg-surface-layer-02 px-1.5 font-mono text-caption font-medium text-content-muted", className)}>{children}</kbd>;
}
