import type { ComponentMeta } from "./meta.types";

export const cardMeta = {
  component: "Card",
  whenNotToUse: [
    {
      when: "A full page section with many actions",
      why: "Cards group one idea; use Section patterns or a page header.",
      instead: "<ConsoleShell> + sections",
    },
  ],
  example: "<Card><CardHeader><CardTitle>Limits</CardTitle></CardHeader><CardContent>\u2026</CardContent></Card>",
} satisfies ComponentMeta;
