"use client";
import * as React from "react";
import { demos } from "./demos";

const gridCols: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

export function SectionShell({ id, group, title, note, children }: { id: string; group: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-border-muted px-6 py-14 md:px-10">
      <div className="flex max-w-170 flex-col gap-2 pb-8">
        <span className="text-caption font-medium text-content-faint">{group}</span>
        <h2 className="text-[32px] font-medium leading-9 tracking-[-0.04em] text-content-base">{title}</h2>
        <p className="text-body text-content-muted">{note}</p>
      </div>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

export function ShowcaseSection({ section }: { section: { id: string; title: string; note: string; components: string[]; cols?: 2 | 3 } }) {
  return (
    <SectionShell id={section.id} group="Components" title={section.title} note={section.note}>
      <div className={`grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-border-muted ring-1 ring-border-muted ${gridCols[section.cols ?? 2]}`}>
        {section.components.map((name) => {
          const Demo = demos[name];
          return (
            <div key={name} className="flex min-w-0 flex-col gap-4 bg-surface-base p-5">
              <div className="font-mono text-caption text-content-faint">{name}</div>
              <div className="min-w-0">{Demo ? <Demo /> : null}</div>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
