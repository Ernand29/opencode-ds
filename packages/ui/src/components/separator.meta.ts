import type { ComponentMeta } from "./meta.types";

export const separatorMeta = {
  component: "Separator",
  whenNotToUse: [
    {
      when: "Decorative spacing",
      why: "Use spacing utilities; a divider adds visual noise without grouping.",
      instead: "<div className=\"h-4\" />",
    },
  ],
  example: "<Separator />",
} satisfies ComponentMeta;
