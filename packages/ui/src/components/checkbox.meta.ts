import type { ComponentMeta } from "./meta.types";

export const checkboxMeta = {
  component: "Checkbox",
  whenNotToUse: [
    {
      when: "A single on/off setting that applies immediately",
      why: "A checkbox implies a later Save; use Switch for instant settings.",
      instead: "<Switch checked={\u2026} onCheckedChange={\u2026} />",
    },
  ],
  example: "<Checkbox label=\"Charge tax\" defaultChecked />",
} satisfies ComponentMeta;
