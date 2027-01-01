"use client";
import * as React from "react";
import { roleHex, colorPrimitives, radii, shadows, typography } from "@opencode-ds/ui/lib/design-tokens.generated";
import { Button } from "@opencode-ds/ui/components/button";
import { Input } from "@opencode-ds/ui/components/input";
import { SectionShell } from "./showcase-grid";

function Swatch({ name, light, dark }: { name: string; light: string; dark: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border-muted bg-surface-layer-01">
      <div className="flex h-10 w-full"><div className="h-full w-1/2" style={{ backgroundColor: light }} /><div className="h-full w-1/2" style={{ backgroundColor: dark }} /></div>
      <div className="flex flex-col px-2 py-1.5"><span className="truncate text-body-sm text-content-base">{name}</span><span className="truncate font-mono text-caption text-content-faint">{light} · {dark}</span></div>
    </div>
  );
}

const shadowClass: Record<string, string> = {
  "button-neutral": "shadow-button-neutral", "button-contrast": "shadow-button-contrast", elements: "shadow-elements", floating: "shadow-floating",
  input: "shadow-input", overlay: "shadow-overlay", raised: "shadow-raised", "switch-off": "shadow-switch-off", "switch-on": "shadow-switch-on",
};

function MotionDemo() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={() => setOn((v) => !v)} className="flex h-10 w-44 cursor-pointer items-center rounded-lg border border-border-base bg-surface-layer-02 px-1">
        <span data-motion="switch-thumb" className={`block size-8 rounded-md bg-surface-accent shadow-button-contrast transition-transform duration-150 ${on ? "translate-x-32" : "translate-x-0"}`} />
      </button>
      <span className="font-mono text-caption text-content-faint">{on ? "150ms · ease-out" : "click to play"}</span>
    </div>
  );
}

export function Foundations() {
  const roles = Object.entries(roleHex);
  const prims = Object.entries(colorPrimitives).filter(([k]) => k !== "alpha-dark-0");
  return (
    <>
      <SectionShell id="color" group="Foundations" title="Color" note={`${roles.length} semantic roles across the Console's dark (default) and light schemes, plus ${prims.length} primitives. Each tile shows light on the left and dark on the right.`}>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading text-content-base">Semantic roles</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">{roles.map(([name, v]) => <Swatch key={name} name={name} light={v.light} dark={v.dark} />)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading text-content-base">Primitives <span className="font-normal text-content-muted">— grey, alpha, and the 8 color scales</span></h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">{prims.map(([name, v]) => <Swatch key={name} name={name} light={v} dark={v} />)}</div>
        </div>
      </SectionShell>

      <SectionShell id="typography" group="Foundations" title="Typography" note="Inter with weights 440 / 530 / 610 at 11–21px, and OpenMono for code and domains. Weight 530 carries hierarchy before size does.">
        <div className="flex flex-col gap-3 rounded-lg border border-border-muted bg-surface-layer-01 p-6">
          {Object.entries(typography).map(([name, t]) => (
            <div key={name} className="flex flex-col gap-1 border-b border-border-muted pb-3 last:border-0 last:pb-0 md:flex-row md:items-baseline md:gap-6">
              <span className="w-32 shrink-0 font-mono text-caption text-content-faint">{name} · {t.fontSize}/{t.lineHeight} · {t.fontWeight}</span>
              <span className={`text-${name} text-content-base`}>OpenCode Console · $0.20 balance · 484% forecast</span>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="shape-depth" group="Foundations" title="Shape & depth" note="Radii 2 / 4 / 6 / 8 / 12 px plus pills. Controls sit at 24 / 28 / 32 / 36 px; elevation tokens cover raised surfaces, overlays and tactile buttons.">
        <div className="flex flex-col gap-3">
          <h3 className="text-heading text-content-base">Radii</h3>
          <div className="flex flex-wrap gap-3">{Object.entries(radii).map(([k, v]) => <div key={k} className="flex flex-col items-center gap-1"><div className="size-16 border border-border-base bg-surface-layer-02" style={{ borderRadius: v }} /><span className="font-mono text-caption text-content-faint">{k} · {v}</span></div>)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading text-content-base">Nested controls</h3>
          <div className="max-w-md rounded-xl border border-border-muted bg-surface-layer-01 p-5">
            <Input label="Workspace name" defaultValue="Default" />
            <div className="mt-4 flex items-center gap-2"><Button variant="primary">Save changes</Button><Button variant="secondary">Cancel</Button><Button variant="ghost">Reset</Button></div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading text-content-base">Elevation</h3>
          <div className="flex flex-wrap gap-3">{Object.keys(shadows).map((k) => <div key={k} className={`flex h-16 w-40 items-center justify-center rounded-lg bg-surface-layer-01 ${shadowClass[k] ?? ""} text-body-sm text-content-muted`}>{k}</div>)}</div>
        </div>
      </SectionShell>

      <SectionShell id="motion" group="Foundations" title="Motion" note="Console hover and press feedback runs at 85 ms ease-out; popovers and drawers use 150 ms with the out and drawer curves.">
        <MotionDemo />
      </SectionShell>
    </>
  );
}
