import type { ComponentMeta } from "./meta.types";

export const dialogMeta = {
  component: "Dialog",
  whenNotToUse: [
    {
      when: "Non-blocking confirmation after save",
      why: "Use Toast; dialogs interrupt flow.",
      instead: "toast.success(\"Saved\")",
    },
  ],
  example: "<Dialog open={open} onOpenChange={setOpen} title=\"Invite member\" description=\"Send an invite to your workspace.\">\u2026</Dialog>",
} satisfies ComponentMeta;
