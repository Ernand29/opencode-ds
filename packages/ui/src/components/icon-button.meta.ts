import type { ComponentMeta } from "./meta.types";

export const iconButtonMeta = {
  component: "IconButton",
  whenNotToUse: [
    {
      when: "Primary CTA",
      why: "Unlabeled icons hide meaning; use Button with text.",
      instead: "<Button variant=\"primary\">",
    },
  ],
  example: "<IconButton label=\"Minimize sidebar\"><PanelLeft /></IconButton>",
} satisfies ComponentMeta;
