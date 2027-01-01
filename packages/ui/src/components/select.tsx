import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; hint?: string; error?: string }

export function Select({ className, label, hint, error, id, children, ...props }: SelectProps) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? <label htmlFor={selectId} className="text-subheading text-content-base">{label}</label> : null}
      <div className="relative">
        <select id={selectId} data-motion="field" className={cn("h-control-md w-full cursor-pointer appearance-none rounded-md border bg-surface-base pl-2.5 pr-8 text-body text-content-base shadow-input outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus disabled:cursor-not-allowed disabled:opacity-50", error ? "border-state-danger-border" : "border-border-base", className)} {...props}>{children}</select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-icon-muted" aria-hidden="true" />
      </div>
      {error ? <p className="text-body-sm text-state-danger-fg">{error}</p> : hint ? <p className="text-body-sm text-content-muted">{hint}</p> : null}
    </div>
  );
}
