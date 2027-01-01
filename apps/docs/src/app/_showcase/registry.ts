// Every component in packages/ui/src/components must appear here once; ds-validate checks it.
export const componentRegistry = [
  "avatar",
  "badge",
  "breadcrumbs",
  "button",
  "card",
  "checkbox",
  "command-menu",
  "console-shell",
  "dialog",
  "empty-state",
  "icon-button",
  "input",
  "kbd",
  "progress",
  "radio-group",
  "search-input",
  "segmented-control",
  "select",
  "separator",
  "skeleton",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "theme-script",
  "theme-switcher",
  "toast",
  "toaster",
  "tooltip",
] as const;

export type SectionId = "actions-inputs" | "data-display" | "feedback-overlays" | "app-shell";

export const sections: { id: SectionId; title: string; note: string; components: string[]; cols?: 2 | 3 }[] = [
  { id: "actions-inputs", title: "Actions & inputs", note: "Buttons, fields, selection controls and keyboard hints, all sized to the Console's 24 / 28 / 32 px control scale.", components: ["button", "icon-button", "search-input", "input", "textarea", "select", "checkbox", "radio-group", "switch", "kbd"], cols: 2 },
  { id: "data-display", title: "Data & display", note: "Cards, rows, tabs and progress on the Console's surface-layer stack.", components: ["card", "avatar", "badge", "table", "tabs", "segmented-control", "progress", "skeleton", "spinner"], cols: 2 },
  { id: "feedback-overlays", title: "Feedback & overlays", note: "Toasts, dialogs, command palette, tooltips and empty states.", components: ["toast", "toaster", "dialog", "command-menu", "tooltip", "empty-state", "separator"], cols: 2 },
  { id: "app-shell", title: "App shell", note: "The Console frame: deep sidebar, workspace switcher, search trigger, header breadcrumb and two color schemes.", components: ["console-shell", "breadcrumbs", "theme-switcher", "theme-script"], cols: 2 },
];

export const foundationLinks = [
  { label: "Color", href: "#color" },
  { label: "Typography", href: "#typography" },
  { label: "Shape & depth", href: "#shape-depth" },
  { label: "Motion", href: "#motion" },
];

export const patternLinks = [{ label: "Home dashboard", href: "/patterns/home" }];
