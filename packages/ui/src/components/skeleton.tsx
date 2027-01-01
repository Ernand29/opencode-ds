import * as React from "react";
import { cn } from "../lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div data-motion="shimmer" className={cn("rounded-md bg-surface-layer-02", className)} />;
}
