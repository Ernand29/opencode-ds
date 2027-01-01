import type { ComponentMeta } from "./meta.types";

export const toastMeta = {
  component: "toast",
  whenNotToUse: [
    {
      when: "Errors that must persist",
      why: "Toasts disappear; use inline error text or a banner.",
      instead: "<Input error=\"\u2026\" />",
    },
  ],
  example: "toast.success(\"Settings saved\")",
} satisfies ComponentMeta;
