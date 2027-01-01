import type { ComponentMeta } from "./meta.types";

export const consoleShellMeta = {
  component: "ConsoleShell",
  whenNotToUse: [
    {
      when: "A marketing or auth page",
      why: "ConsoleShell is the authenticated product frame; login uses its own centered layout.",
      instead: "A plain centered page",
    },
  ],
  example: "<ConsoleShell workspace=\"Default\" sections={sections} breadcrumbs={[{ label: \"Home\" }]}>\u2026</ConsoleShell>",
} satisfies ComponentMeta;
