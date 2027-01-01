import type { ComponentMeta } from "./meta.types";

export const themeSwitcherMeta = {
  component: "ThemeSwitcher",
  whenNotToUse: [
    {
      when: "Inside dense toolbars or tables",
      why: "Theme switching is a global preference; keep it in account or showcase header.",
      instead: "Account menu",
    },
  ],
  example: "<ThemeSwitcher />",
} satisfies ComponentMeta;
