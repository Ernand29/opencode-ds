import type { ComponentMeta } from "./meta.types";

export const skeletonMeta = {
  component: "Skeleton",
  whenNotToUse: [
    {
      when: "A short action spinner",
      why: "Skeletons mirror layout; for inline waits use Spinner.",
      instead: "<Spinner />",
    },
  ],
  example: "<Skeleton className=\"h-8 w-40\" />",
} satisfies ComponentMeta;
