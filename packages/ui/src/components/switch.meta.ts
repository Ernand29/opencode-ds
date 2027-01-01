import type { ComponentMeta } from "./meta.types";

export const switchMeta = {
  component: "Switch",
  whenNotToUse: [
    {
      when: "Multiple choices that need a Save step",
      why: "Use Checkbox in forms with Submit.",
      instead: "<Checkbox label=\"\u2026\" />",
    },
  ],
  example: "<Switch label=\"Leaderboard visible to members\" defaultChecked />",
} satisfies ComponentMeta;
