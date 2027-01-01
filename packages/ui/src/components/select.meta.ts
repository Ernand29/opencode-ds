import type { ComponentMeta } from "./meta.types";

export const selectMeta = {
  component: "Select",
  whenNotToUse: [
    {
      when: "Two boolean choices",
      why: "Use a Switch or Checkbox instead.",
      instead: "<Switch label=\"\u2026\" />",
    },
  ],
  example: "<Select label=\"Interval\"><option>Daily</option><option>Weekly</option></Select>",
} satisfies ComponentMeta;
