import type { ComponentMeta } from "./meta.types";

export const searchInputMeta = {
  component: "SearchInput",
  whenNotToUse: [
    {
      when: "Entering a literal value in a form",
      why: "SearchInput opens search; use Input for form fields.",
      instead: "<Input label=\"Name\" />",
    },
  ],
  example: "<SearchInput onClick={openPalette} />",
} satisfies ComponentMeta;
