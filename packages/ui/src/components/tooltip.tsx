import * as React from "react";
import { cn } from "../lib/utils";

export function Tooltip({ content, side = "top", children, className }: { content: React.ReactNode; side?: "top" | "bottom"; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("group relative inline-flex", className)}>
      {children}
      <span role="tooltip" className={cn("pointer-events-none absolute left-1/2 z-50 w-max max-w-64 -translate-x-1/2 rounded-md border border-border-base bg-surface-layer-02 px-2 py-1 text-body-sm text-content-base opacity-0 shadow-floating transition-opacity duration-[85ms] group-hover:opacity-100 group-focus-within:opacity-100", side === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5")}>{content}</span>
    </span>
  );
}
