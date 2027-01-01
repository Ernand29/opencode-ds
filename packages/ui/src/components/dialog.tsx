"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../lib/utils";
import { IconButton } from "./icon-button";

export function Dialog({ open, onOpenChange, title, description, children, footer, size = "md", className }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; children?: React.ReactNode; footer?: React.ReactNode; size?: "sm" | "md" | "lg"; className?: string }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onOpenChange(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation">
      <div data-motion="backdrop" className="absolute inset-0 bg-overlay-scrim" onClick={() => onOpenChange(false)} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label={title} data-motion="popup" className={cn("relative flex max-h-[min(640px,calc(100dvh-32px))] w-full flex-col overflow-hidden rounded-xl border border-border-base bg-surface-layer-01 shadow-overlay", size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-2xl" : "max-w-lg", className)}>
        <div className="flex items-start justify-between gap-4 px-4 pb-2 pt-4">
          <div className="min-w-0">
            <h2 className="text-heading text-content-base">{title}</h2>
            {description ? <p className="mt-1 text-body text-content-muted">{description}</p> : null}
          </div>
          <IconButton label="Close dialog" size="sm" onClick={() => onOpenChange(false)}><X /></IconButton>
        </div>
        {children ? <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">{children}</div> : null}
        {footer ? <div className="flex items-center justify-end gap-2 border-t border-border-muted px-4 py-3">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
