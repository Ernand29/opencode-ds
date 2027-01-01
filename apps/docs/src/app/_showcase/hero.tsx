"use client";
import * as React from "react";
import { Check, Copy, Github } from "lucide-react";
import { motion, roleHex, typography, shadows, colorPrimitives } from "@opencode-ds/ui/lib/design-tokens.generated";
import { componentRegistry } from "./registry";

const SOURCE = "git clone https://github.com/Ernand29/opencode-ds";

function CopySource() {
  const [copied, setCopied] = React.useState(false);
  return (
    <button type="button" aria-label="Copy git clone command" onClick={async () => { try { await navigator.clipboard.writeText(SOURCE); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); } }} className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-icon-muted outline-none transition-colors hover:bg-overlay-hover hover:text-icon-base focus-visible:outline-2 focus-visible:outline-border-focus">
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

export function Hero() {
  const stats = [
    { value: componentRegistry.length, label: "Components" },
    { value: Object.keys(roleHex).length, label: "Color roles" },
    { value: Object.keys(typography).length, label: "Type presets" },
    { value: Object.keys(shadows).length, label: "Shadows" },
    { value: Object.keys(colorPrimitives).length, label: "Primitives" },
  ];
  return (
    <section className="flex flex-col gap-10 px-6 pb-14 pt-16 md:px-10 md:pt-20">
      <div className="flex max-w-180 flex-col gap-5">
        <span className="inline-flex h-5 shrink-0 items-center gap-1 self-start whitespace-nowrap rounded-pill border border-border-base bg-surface-layer-01 px-2 text-caption text-content-muted">Unofficial · measured from the OpenCode Console</span>
        <h1 className="text-balance text-[44px] font-medium leading-[44px] tracking-[-0.05em] text-content-base md:text-[64px] md:leading-[64px]">OpenCode Console Design System</h1>
        <p className="text-pretty text-[18px] leading-[32px] text-content-muted">Tokens and components measured from the live OpenCode Console at opencode.ai/console. Dark by default, with the Console&apos;s light color scheme behind one data attribute.</p>
        <div className="flex flex-wrap gap-3">
          <a href="#actions-inputs" className="inline-flex h-9 items-center justify-center rounded-md bg-surface-accent px-3 text-body font-medium text-content-contrast shadow-button-contrast transition-colors hover:bg-content-accent-hover">Browse components</a>
          <a href="https://github.com/Ernand29/opencode-ds" target="_blank" rel="noreferrer" className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border-base bg-surface-button-neutral px-3 text-body font-medium text-content-base shadow-button-neutral transition-colors hover:bg-surface-layer-02"><Github className="size-4" />View on GitHub</a>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border-muted ring-1 ring-border-muted md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 bg-surface-base p-5">
            <dt className="text-body text-content-muted">{s.label}</dt>
            <dd className="text-metric tabular-nums text-content-base">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex max-w-180 flex-col gap-2">
        <p className="text-body text-content-muted">Get the source</p>
        <div className="flex min-h-10 items-center gap-2 rounded-md border border-border-base bg-surface-layer-01 pl-3 pr-1.5 text-content-base">
          <pre className="flex-1 overflow-x-auto py-2 font-mono text-mono">$ {SOURCE}</pre>
          <CopySource />
        </div>
      </div>
      <p className="text-body-sm text-content-faint">Motion tokens: {Object.keys(motion).length} · {Object.keys(roleHex).length} light/dark role pairs · {Object.keys(typography).length} type presets</p>
    </section>
  );
}
