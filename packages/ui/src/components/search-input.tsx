import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { Kbd } from "./kbd";

export function SearchInput({ shortcut = "Ctrl K", className, placeholder = "Search", onClick }: { shortcut?: string; className?: string; placeholder?: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cn("group flex h-control-md w-full cursor-pointer items-center gap-2 rounded-md border border-border-base bg-surface-layer-01 px-2 text-left text-body text-content-muted shadow-input transition-colors duration-[85ms] hover:bg-surface-layer-02 hover:text-content-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus", className)}>
      <Search className="size-4 shrink-0 text-icon-muted" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{placeholder}</span>
      {shortcut ? <Kbd>{shortcut}</Kbd> : null}
    </button>
  );
}
