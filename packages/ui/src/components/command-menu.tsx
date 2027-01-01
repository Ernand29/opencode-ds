"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { Kbd } from "./kbd";

export type CommandItem = { value: string; label: string; group?: string; hint?: string; icon?: React.ReactNode; onSelect?: () => void };

function CommandPanel({ onOpenChange, items, placeholder, className }: { onOpenChange: (open: boolean) => void; items: CommandItem[]; placeholder: string; className?: string }) {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const filtered = React.useMemo(() => { const q = query.trim().toLowerCase(); return q ? items.filter((i) => i.label.toLowerCase().includes(q) || (i.group ?? "").toLowerCase().includes(q)) : items; }, [items, query]);
  const safeActive = Math.min(active, Math.max(0, filtered.length - 1));
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(safeActive + 1, Math.max(0, filtered.length - 1))); }
      if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(safeActive - 1, 0)); }
      if (e.key === "Enter") { e.preventDefault(); const item = filtered[safeActive]; if (item) { item.onSelect?.(); onOpenChange(false); } }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, safeActive, onOpenChange]);
  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-60 flex items-start justify-center px-4 pt-[12vh]" role="presentation">
      <div data-motion="backdrop" className="absolute inset-0 bg-overlay-scrim" onClick={() => onOpenChange(false)} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label="Command menu" data-motion="popup" className={cn("relative w-full max-w-lg overflow-hidden rounded-xl border border-border-base bg-surface-layer-01 shadow-overlay", className)}>
        <div className="flex items-center gap-2 border-b border-border-muted px-3">
          <Search className="size-4 shrink-0 text-icon-muted" aria-hidden="true" />
          <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} placeholder={placeholder} aria-label={placeholder} className="h-11 min-w-0 flex-1 bg-transparent text-body text-content-base outline-none placeholder:text-content-faint" />
          <Kbd>Esc</Kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-1.5" role="listbox">
          {filtered.length === 0 ? <div className="px-3 py-8 text-center text-body text-content-muted">No results for “{query}”</div> : filtered.map((item, i) => {
            const showGroup = item.group && item.group !== lastGroup; lastGroup = item.group ?? "";
            return (
              <React.Fragment key={item.value}>
                {showGroup ? <div className="px-2.5 pb-1 pt-2 text-caption text-content-faint">{item.group}</div> : null}
                <button type="button" role="option" aria-selected={i === safeActive} onMouseEnter={() => setActive(i)} onClick={() => { item.onSelect?.(); onOpenChange(false); }} className={cn("flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-body outline-none transition-colors duration-[85ms]", i === safeActive ? "bg-overlay-hover text-content-base" : "text-content-muted")}>
                  {item.icon ? <span className="shrink-0 text-icon-muted [&_svg]:size-4">{item.icon}</span> : null}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.hint ? <span className="shrink-0 text-caption text-content-faint">{item.hint}</span> : null}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CommandMenu({ open, onOpenChange, items, placeholder = "Search console…", className }: { open: boolean; onOpenChange: (open: boolean) => void; items: CommandItem[]; placeholder?: string; className?: string }) {
  if (!open || typeof document === "undefined") return null;
  return createPortal(<CommandPanel onOpenChange={onOpenChange} items={items} placeholder={placeholder} className={className} />, document.body);
}
