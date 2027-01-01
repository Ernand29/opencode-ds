import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex min-w-0 items-center gap-1 overflow-hidden whitespace-nowrap text-body-sm", className)}>
      {items.map((item, i) => (
        <React.Fragment key={item.label + i}>
          {i > 0 ? <ChevronRight className="size-3.5 shrink-0 text-icon-faint" aria-hidden="true" /> : null}
          {item.href && i < items.length - 1 ? (
            <a href={item.href} className="truncate text-content-muted transition-colors hover:text-content-base">{item.label}</a>
          ) : (
            <span aria-current={i === items.length - 1 ? "page" : undefined} className={cn("truncate", i === items.length - 1 ? "font-medium text-content-base" : "text-content-muted")}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
