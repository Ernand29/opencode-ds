import * as React from "react";
import { cn } from "../lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; hint?: string; error?: string }

export function Textarea({ className, label, hint, error, id, ...props }: TextareaProps) {
  const generatedId = React.useId();
  const areaId = id ?? generatedId;
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? <label htmlFor={areaId} className="text-subheading text-content-base">{label}</label> : null}
      <textarea id={areaId} data-motion="field" className={cn("min-h-20 w-full resize-y rounded-md border bg-surface-base px-2.5 py-2 text-body text-content-base shadow-input outline-none placeholder:text-content-faint focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus disabled:cursor-not-allowed disabled:opacity-50", error ? "border-state-danger-border" : "border-border-base", className)} {...props} />
      {error ? <p className="text-body-sm text-state-danger-fg">{error}</p> : hint ? <p className="text-body-sm text-content-muted">{hint}</p> : null}
    </div>
  );
}
