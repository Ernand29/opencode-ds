import type { ComponentMeta } from "./meta.types";

export const radioGroupMeta = {
  component: "RadioGroup",
  whenNotToUse: [
    {
      when: "More than ~6 options",
      why: "Long lists belong in a Select; radio groups get unwieldy.",
      instead: "<Select>",
    },
  ],
  example: "<RadioGroup options={[{ value: \"all\", label: \"All models\" }]} defaultValue=\"all\" />",
} satisfies ComponentMeta;
