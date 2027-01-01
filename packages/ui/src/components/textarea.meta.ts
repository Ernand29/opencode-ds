import type { ComponentMeta } from "./meta.types";

export const textareaMeta = {
  component: "Textarea",
  whenNotToUse: [
    {
      when: "Single-line values",
      why: "Use Input; textareas waste vertical space.",
      instead: "<Input label=\"Name\" />",
    },
  ],
  example: "<Textarea label=\"Instructions\" placeholder=\"Shared instructions for this workspace\" />",
} satisfies ComponentMeta;
