import type { ComponentMeta } from "./meta.types";

export const emptyStateMeta = {
  component: "EmptyState",
  whenNotToUse: [
    {
      when: "A load error",
      why: "Errors need a retry path and error semantics; use a critical notice.",
      instead: "<p role=\"alert\">",
    },
  ],
  example: "<EmptyState title=\"No MCP servers connected\" description=\"Connect a server to use its tools in OpenCode.\" action={<Button>Connect</Button>} />",
} satisfies ComponentMeta;
