import type { ComponentMeta } from "./meta.types";

export const toasterMeta = {
  component: "Toaster",
  whenNotToUse: [
    {
      when: "More than once per app",
      why: "Mount a single Toaster at the root; duplicates stack toasts.",
      instead: "One <Toaster /> in layout.tsx",
    },
  ],
  example: "<Toaster />",
} satisfies ComponentMeta;
