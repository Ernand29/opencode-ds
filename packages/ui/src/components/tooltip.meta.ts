import type { ComponentMeta } from "./meta.types";

export const tooltipMeta = {
  component: "Tooltip",
  whenNotToUse: [
    {
      when: "Touch-only or critical information",
      why: "Tooltips are hard to discover on touch; put the info inline.",
      instead: "<p className=\"text-body-sm text-content-muted\">",
    },
  ],
  example: "<Tooltip content=\"Minimize sidebar\"><IconButton label=\"Minimize sidebar\"><PanelLeft /></IconButton></Tooltip>",
} satisfies ComponentMeta;
