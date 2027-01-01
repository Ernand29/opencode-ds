import type { ComponentMeta } from "./meta.types";

export const inputMeta = {
  component: "Input",
  whenNotToUse: [
    {
      when: "A search or command trigger",
      why: "Use SearchInput for search; Input is for form values.",
      instead: "<SearchInput />",
    },
  ],
  example: "<Input label=\"Workspace name\" defaultValue=\"Default\" />",
} satisfies ComponentMeta;
