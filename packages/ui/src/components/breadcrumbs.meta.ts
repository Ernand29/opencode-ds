import type { ComponentMeta } from "./meta.types";

export const breadcrumbsMeta = {
  component: "Breadcrumbs",
  whenNotToUse: [
    {
      when: "Primary navigation",
      why: "Breadcrumbs are orientation, not a menu; use ConsoleShell navigation.",
      instead: "<ConsoleShell sections={\u2026}>",
    },
  ],
  example: "<Breadcrumbs items={[{ label: \"Settings\", href: \"#\" }, { label: \"Workspace\" }]} />",
} satisfies ComponentMeta;
