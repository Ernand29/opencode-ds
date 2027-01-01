"use client";
import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../lib/utils";

function subscribe(cb: () => void) { window.addEventListener("opencode-color-scheme-change", cb); return () => window.removeEventListener("opencode-color-scheme-change", cb); }
function getSnapshot() { return typeof document !== "undefined" && document.documentElement.getAttribute("data-color-scheme") === "light"; }

/** Toggles the Console's two color schemes, stored under `opencode-color-scheme`. */
export function ThemeSwitcher({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const light = React.useSyncExternalStore(subscribe, getSnapshot, () => false);
  const toggle = () => {
    const next = light ? "dark" : "light";
    document.documentElement.setAttribute("data-color-scheme", next);
    try { localStorage.setItem("opencode-color-scheme", next); } catch { /* storage disabled */ }
    window.dispatchEvent(new Event("opencode-color-scheme-change"));
  };
  return (
    <button type="button" onClick={toggle} aria-label={light ? "Switch to dark scheme" : "Switch to light scheme"} data-motion="press" className={cn("inline-flex cursor-pointer items-center justify-center rounded-md border border-border-base bg-surface-button-neutral text-icon-muted shadow-button-neutral outline-none transition-colors duration-[85ms] hover:bg-overlay-hover hover:text-icon-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus", size === "sm" ? "size-6 [&_svg]:size-3.5" : "size-7 [&_svg]:size-4", className)}>
      {light ? <Sun /> : <Moon />}
    </button>
  );
}
