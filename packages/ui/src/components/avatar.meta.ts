import type { ComponentMeta } from "./meta.types";

export const avatarMeta = {
  component: "Avatar",
  whenNotToUse: [
    {
      when: "A large decorative hero image",
      why: "Avatars identify an entity in dense UI; use an image block instead.",
      instead: "<Thumbnail> or <img>",
    },
  ],
  example: "<Avatar name=\"Default\" size=\"md\" />",
} satisfies ComponentMeta;
