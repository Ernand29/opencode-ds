import type { ComponentMeta } from "./meta.types";

export const tabsMeta = {
  component: "Tabs",
  whenNotToUse: [
    {
      when: "Primary navigation",
      why: "Tabs live inside one page; navigation uses ConsoleShell.",
      instead: "<ConsoleShell sections={\u2026}>",
    },
  ],
  example: "<Tabs items={[{ value: \"general\", label: \"General\" }, { value: \"billing\", label: \"Billing\" }]} />",
} satisfies ComponentMeta;
