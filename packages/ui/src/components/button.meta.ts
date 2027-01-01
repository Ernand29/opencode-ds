import type { ComponentMeta } from "./meta.types";

export const buttonMeta = {
  component: "Button",
  whenNotToUse: [
    {
      when: "Navigation to another page",
      why: "Links keep browser semantics; use an anchor.",
      instead: "<a className=\"text-content-accent\">",
    },
  ],
  example: "<Button variant=\"primary\">Connect Go</Button>",
} satisfies ComponentMeta;
