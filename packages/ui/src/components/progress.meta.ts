import type { ComponentMeta } from "./meta.types";

export const progressMeta = {
  component: "Progress",
  whenNotToUse: [
    {
      when: "Indeterminate loading",
      why: "Progress needs a known value; use Spinner.",
      instead: "<Spinner />",
    },
  ],
  example: "<Progress value={65} tone=\"accent\" />",
} satisfies ComponentMeta;
