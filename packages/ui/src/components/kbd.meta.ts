import type { ComponentMeta } from "./meta.types";

export const kbdMeta = {
  component: "Kbd",
  whenNotToUse: [
    {
      when: "A primary button",
      why: "Shortcut hints annotate controls; use Button for actions.",
      instead: "<Button>",
    },
  ],
  example: "<Kbd>Ctrl K</Kbd>",
} satisfies ComponentMeta;
