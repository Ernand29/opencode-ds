import * as React from "react";
import { cn } from "../lib/utils";

export function EmptyState({ icon, title, description, action, className }: { icon?: React.ReactNode; title: string; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-base bg-surface-layer-01 px-6 py-10 text-center", className)}>
      {icon ? <span className="flex size-10 items-center justify-center rounded-lg bg-surface-layer-02 text-icon-muted [&_svg]:size-5">{icon}</span> : null}
      <div className="text-subheading text-content-base">{title}</div>
      {description ? <p className="max-w-sm text-body text-content-muted">{description}</p> : null}
      {action ? <div className="mt-2 flex items-center gap-2">{action}</div> : null}
    </div>
  );
}
