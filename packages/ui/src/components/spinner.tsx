import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

export function Spinner({ size = "md", className, label = "Loading" }: { size?: "sm" | "md" | "lg"; className?: string; label?: string }) {
  return <span role="status" aria-label={label} className={cn("inline-flex text-content-muted", className)}><Loader2 data-motion="spinner" className={cn(size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4")} aria-hidden="true" /></span>;
}
