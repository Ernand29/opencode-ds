import type { ComponentMeta } from "./meta.types";

export const tableMeta = {
  component: "Table",
  whenNotToUse: [
    {
      when: "A marketing pricing grid",
      why: "Tables are for scannable record sets with stable columns.",
      instead: "<Card> grid",
    },
  ],
  example: "<Table><TableHeader><TableRow><TableHead>Status</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>429</TableCell></TableRow></TableBody></Table>",
} satisfies ComponentMeta;
