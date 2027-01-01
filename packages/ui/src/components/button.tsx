import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium outline-none transition-[background-color,color,box-shadow,transform] duration-[85ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-surface-accent text-content-contrast shadow-button-contrast hover:bg-content-accent-hover",
        secondary: "bg-surface-button-neutral text-content-base shadow-button-neutral hover:bg-surface-layer-02",
        ghost: "text-content-muted hover:bg-overlay-hover hover:text-content-base",
        danger: "bg-state-danger-bg text-state-danger-fg border border-state-danger-border hover:brightness-110",
      },
      size: {
        sm: "h-control-sm px-2 text-caption [&_svg]:size-3.5",
        md: "h-control-md px-3 text-label [&_svg]:size-4",
        lg: "h-control-lg px-3.5 text-label [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { loading?: boolean }

export function Button({ className, variant, size, loading, children, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} disabled={disabled || loading} data-motion="press" {...props}>
      {loading ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
