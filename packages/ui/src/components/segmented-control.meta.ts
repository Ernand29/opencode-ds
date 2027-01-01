import type { ComponentMeta } from "./meta.types";

export const segmentedControlMeta = {
  component: "SegmentedControl",
  whenNotToUse: [
    {
      when: "More than 4 options",
      why: "Too many segments wrap or shrink; use Tabs or Select.",
      instead: "<Tabs items={\u2026} />",
    },
  ],
  example: "<SegmentedControl options={[{ value: \"line\", label: \"Line\" }, { value: \"bars\", label: \"Bars\" }]} />",
} satisfies ComponentMeta;
