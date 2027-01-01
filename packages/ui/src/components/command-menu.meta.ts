import type { ComponentMeta } from "./meta.types";

export const commandMenuMeta = {
  component: "CommandMenu",
  whenNotToUse: [
    {
      when: "Choosing a value in a form",
      why: "CommandMenu is global navigation; use Select.",
      instead: "<Select options={\u2026}>",
    },
  ],
  example: "<CommandMenu open={open} onOpenChange={setOpen} items={items} />",
} satisfies ComponentMeta;
