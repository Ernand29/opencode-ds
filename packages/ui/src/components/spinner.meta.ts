import type { ComponentMeta } from "./meta.types";

export const spinnerMeta = {
  component: "Spinner",
  whenNotToUse: [
    {
      when: "Known usage percentage",
      why: "Use Progress when a value exists.",
      instead: "<Progress value={42} />",
    },
  ],
  example: "<Spinner />",
} satisfies ComponentMeta;
