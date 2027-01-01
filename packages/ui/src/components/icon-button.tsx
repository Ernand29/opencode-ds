import * as React from "react";
import { cn } from "../lib/utils";

export function IconButton({ className, size = "md", variant = "ghost", label, children, type = "button", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: "sm" | "md" | "lg"; variant?: "ghost" | "outline"; label: string }) {
  return (
    <button type={type} aria-label={label} title={label} data-motion="press" className={cn("inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md outline-none transition-colors duration-[85ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none disabled:opacity-50", size === "sm" ? "size-6 [&_svg]:size-3.5" : size === "lg" ? "size-8 [&_svg]:size-4" : "size-7 [&_svg]:size-4", variant === "outline" ? "bg-surface-button-neutral text-icon-base shadow-button-neutral hover:bg-surface-layer-02" : "text-icon-muted hover:bg-overlay-hover hover:text-icon-base", className)} {...props}>
      {children}
    </button>
  );
}
