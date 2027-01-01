import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { label?: string; description?: string }

export function Checkbox({ className, label, description, id, ...props }: CheckboxProps) {
  const generatedId = React.useId();
  const boxId = id ?? generatedId;
  return (
    <label htmlFor={boxId} className={cn("group flex cursor-pointer items-start gap-2.5", props.disabled && "cursor-not-allowed opacity-50", className)}>
      <span className="relative mt-0.5 inline-flex size-4 shrink-0 items-center justify-center">
        <input id={boxId} type="checkbox" className="peer size-4 cursor-pointer appearance-none rounded-sm border border-border-strong bg-surface-layer-01 shadow-input transition-colors duration-[85ms] checked:border-surface-accent checked:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:cursor-not-allowed" {...props} />
        <Check aria-hidden="true" data-motion="checkbox-mark" className="pointer-events-none absolute size-3 scale-50 text-content-contrast opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100" strokeWidth={2.5} />
      </span>
      {label || description ? (
        <span className="flex min-w-0 flex-col">
          {label ? <span className="text-body text-content-base">{label}</span> : null}
          {description ? <span className="text-body-sm text-content-muted">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
