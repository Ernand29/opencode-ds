import type { ComponentMeta } from "./meta.types";

export const badgeMeta = {
  component: "Badge",
  whenNotToUse: [
    {
      when: "Long explanatory text",
      why: "Badges are scannable tokens, not copy; use a Note or paragraph.",
      instead: "<p className=\"text-body text-content-muted\">",
    },
  ],
  example: "<Badge tone=\"danger\">429</Badge>",
} satisfies ComponentMeta;
