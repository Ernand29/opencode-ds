import * as React from "react";
import { cn } from "../lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; hint?: string; error?: string; leading?: React.ReactNode; trailing?: React.ReactNode; containerClassName?: string }

export function Input({ className, containerClassName, label, hint, error, leading, trailing, id, ...props }: InputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  return (
    <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
      {label ? <label htmlFor={inputId} className="text-subheading text-content-base">{label}</label> : null}
      <div data-motion="field" className={cn("flex h-control-md items-center gap-1.5 rounded-md border bg-surface-base px-2 text-body text-content-base shadow-input focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-border-focus", error ? "border-state-danger-border" : "border-border-base", props.disabled && "opacity-50", className)}>
        {leading ? <span className="shrink-0 text-icon-muted [&_svg]:size-4">{leading}</span> : null}
        <input id={inputId} className="h-full min-w-0 flex-1 bg-transparent text-body text-content-base outline-none placeholder:text-content-faint disabled:cursor-not-allowed" {...props} />
        {trailing ? <span className="flex shrink-0 items-center gap-1 text-content-faint">{trailing}</span> : null}
      </div>
      {error ? <p className="text-body-sm text-state-danger-fg">{error}</p> : hint ? <p className="text-body-sm text-content-muted">{hint}</p> : null}
    </div>
  );
}
