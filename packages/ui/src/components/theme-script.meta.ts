import type { ComponentMeta } from "./meta.types";

export const themeScriptMeta = {
  component: "ThemeScript",
  whenNotToUse: [
    {
      when: "A per-component theme fork",
      why: "The whole console has one scheme; put ThemeScript once in <head>.",
      instead: "<head><ThemeScript /></head>",
    },
  ],
  example: "<ThemeScript />",
} satisfies ComponentMeta;
