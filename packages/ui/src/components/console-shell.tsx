import * as React from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "../lib/utils";
import { Avatar } from "./avatar";
import { Kbd } from "./kbd";
import { Badge } from "./badge";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

export type ShellNavItem = { label: string; icon?: React.ReactNode; href?: string; active?: boolean; disabled?: boolean; badge?: React.ReactNode; children?: { label: string; href?: string; active?: boolean; badge?: React.ReactNode }[] };
export type ShellNavSection = { label?: string; items: ShellNavItem[] };

export function ConsoleShell({ workspace = "Default", sections, breadcrumbs, headerActions, status, account, onSearch, searchShortcut = "Ctrl K", children, className }: { workspace?: string; sections: ShellNavSection[]; breadcrumbs?: Crumb[]; headerActions?: React.ReactNode; status?: { label: string; tone?: "warning" | "success" | "danger" | "neutral" }; account?: { name: string; email?: string }; onSearch?: () => void; searchShortcut?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-dvh w-full gap-2 bg-surface-deep p-2 text-body text-content-base", className)}>
      <aside className="sticky top-2 flex h-full max-h-[calc(100dvh-16px)] w-52 shrink-0 flex-col">
        <div className="flex h-12 shrink-0 items-center px-1">
          <button type="button" className="flex h-7 w-full min-w-0 cursor-pointer items-center gap-2 rounded-md px-2 text-left text-body-sm text-content-muted transition-colors duration-[85ms] hover:bg-overlay-hover">
            <Avatar name={workspace} size="xs" tone="gray" />
            <span className="min-w-0 flex-1 truncate font-medium text-content-base">{workspace}</span>
            <ChevronDown className="size-4 shrink-0 text-icon-muted" aria-hidden="true" />
          </button>
        </div>
        <div className="shrink-0 px-1 py-2">
          <button type="button" onClick={onSearch} className="flex h-7 w-full cursor-pointer items-center gap-2 rounded-md border border-border-base bg-surface-layer-01 px-2 text-left text-body-sm text-content-muted shadow-input transition-colors duration-[85ms] hover:bg-surface-layer-02 hover:text-content-base">
            <Search className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate">Search</span>
            <Kbd>{searchShortcut}</Kbd>
          </button>
        </div>
        <nav aria-label="Console navigation" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-1 pb-2">
          {sections.map((section, si) => (
            <div key={section.label ?? si} className="flex flex-col gap-0.5">
              {section.label ? <div className="px-2 pb-1 text-caption text-content-faint">{section.label}</div> : null}
              {section.items.map((item) => (
                <React.Fragment key={item.label}>
                  <a href={item.href ?? "#"} aria-current={item.active ? "page" : undefined} aria-disabled={item.disabled || undefined} className={cn("flex h-8 shrink-0 items-center gap-2 rounded-md px-2 text-body-sm font-medium outline-none transition-colors duration-[85ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus", item.disabled ? "cursor-not-allowed text-content-faint opacity-50" : item.active ? "bg-overlay-hover text-content-base" : "text-content-muted hover:bg-overlay-hover hover:text-content-base")}>
                    {item.icon ? <span className={cn("shrink-0 [&_svg]:size-4", item.active ? "text-icon-base" : "text-icon-muted")}>{item.icon}</span> : null}
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge ? <Badge tone="neutral">{item.badge}</Badge> : null}
                  </a>
                  {item.children?.map((child) => (
                    <a key={child.label} href={child.href ?? "#"} aria-current={child.active ? "page" : undefined} className={cn("flex h-8 items-center rounded-md pl-8 pr-2 text-body-sm transition-colors duration-[85ms]", child.active ? "bg-overlay-hover text-content-base" : "text-content-muted hover:bg-overlay-hover hover:text-content-base")}>{child.label}{child.badge ? <span className="ml-auto">{child.badge}</span> : null}</a>
                  ))}
                </React.Fragment>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex shrink-0 flex-col gap-2 border-t border-border-muted px-1 py-2">
          {status ? <div className="flex items-center gap-2 px-2 text-body-sm text-content-muted"><span className={cn("size-1.5 rounded-pill", status.tone === "success" ? "bg-state-success-fg" : status.tone === "danger" ? "bg-state-danger-fg" : status.tone === "warning" ? "bg-state-warning-fg" : "bg-content-muted")} />{status.label}</div> : null}
          {account ? <button type="button" className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors duration-[85ms] hover:bg-overlay-hover"><Avatar name={account.name} size="sm" /><span className="flex min-w-0 flex-col"><span className="truncate text-body-sm text-content-base">{account.name}</span>{account.email ? <span className="truncate text-caption text-content-faint">{account.email}</span> : null}</span></button> : null}
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border-muted bg-surface-base shadow-elements">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border-base px-2.5">
          <div className="min-w-0 flex-1">{breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}</div>
          {headerActions ? <div className="flex shrink-0 items-center gap-2">{headerActions}</div> : null}
          {account ? <div className="flex h-8 items-center gap-2 border-l border-border-muted pl-2"><Avatar name={account.name} size="sm" /></div> : null}
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
