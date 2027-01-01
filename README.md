# OpenCode Console Design System

A code implementation of the **OpenCode Console** design system, measured from the live console at [opencode.ai/console](https://opencode.ai/console): **30 React components**, **88 semantic color roles** for the Console's dark (default) and light schemes, **147 primitives**, Inter + OpenMono typography, elevation and motion on Next.js 16, Tailwind v4 and React 19, with a validator and lint rules that keep screens on-system.

> Unofficial. Not affiliated with or endorsed by OpenCode.
>
> **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by Julian Romli — the repository structure, `DESIGN.md` pipeline, component metadata, validator/lint enforcement and showcase/pattern layout follow that project. The design system itself (tokens, components, states, tones) is taken from the live OpenCode Console, not from geist.

![The showcase home page in the Console's dark scheme: a deep sidebar of foundations and component groups next to the OpenCode Console Design System intro, token counts, and GitHub / color scheme buttons](.github/assets/showcase.webp)

## Highlights

- **One source of truth.** Every value lives in [`packages/ui/DESIGN.md`](packages/ui/DESIGN.md): 147 console primitives (`grey` 50–1200, eight color scales 100–1200, alpha light/dark 0–100), 88 semantic roles with light and dark values, 9 type presets, radii, 9 elevation shadows and motion. A generator turns it into Tailwind v4 theme CSS and typed TypeScript tokens (`bun run ds:theme`).
- **Dark first, light included.** The Console defaults to dark (`surface-base #161616`, `content-base #fafafa`, deep `#080808` sidebar). The light scheme is the same roles behind `[data-color-scheme="light"]` — one attribute swaps the whole UI, exactly like the Console.
- **Grounded in the Console's own variables.** Names come from the live `--v2-*` tokens: `background-bg-*` → `surface-*`, `text-text-*` → `content-*`, `border-border-*` → `border-*`, `icon-icon-*` → `icon-*`, plus the four status tones (`state-{info,success,warning,danger}-{bg,border,fg}`), avatars, overlays and agent accents.
- **Typography carries hierarchy with weight 530.** Inter at 440 / 530 / 610 across 11 / 12 / 13 / 15 / 21 px, OpenMono for code and domains. Controls sit on a 24 / 28 / 32 / 36 px height scale (28 px is the default for buttons and fields) with 2 / 4 / 6 / 8 / 12 px radii.
- **30 components, each with rules.** Every component ships with a `.meta.ts` holding when not to use it, what to use instead, aliases and a canonical example; the showcase renders all of them in every state.
- **Enforced, not just documented.** `bun run ds:validate` fails if generated files drift from `DESIGN.md`, if a component lacks meta, if the showcase registry misses one, or if components/screens use raw hex colors. `@shadcn/lint` blocks off-token arbitrary values and restyling.
- **Motion from the console.** 85 ms hover/press feedback, 100–300 ms durations, and the standard, out, in-out and drawer curves measured from the live CSS; `prefers-reduced-motion` zeroes all of them.
- **Pattern Home dashboard** built only from the package: the Console shell, usage forecast chart, limits / models / billing cards, requests and audit rails.

## Screenshots

The showcase renders every component in every state. The Home dashboard pattern is built only from the package's components and color roles. Screenshots use the dark (default) scheme unless noted.

<table>
  <tr>
    <td width="50%"><img src=".github/assets/showcase.webp" alt="Showcase home in the dark scheme: deep sidebar, OpenCode Console Design System hero, 30 components, 88 color roles, 147 primitives, and the GitHub and color-scheme buttons"></td>
    <td width="50%"><img src=".github/assets/showcase-light.webp" alt="Showcase home in the light color scheme: same layout with white surfaces and dark ink"></td>
  </tr>
  <tr>
    <td align="center"><sub>Showcase — dark (default)</sub></td>
    <td align="center"><sub>Showcase — light scheme</sub></td>
  </tr>
  <tr>
    <td><img src=".github/assets/showcase-components.webp" alt="Showcase Actions &amp; inputs: buttons, icon buttons, search input, text fields with error state, textarea, select, checkbox, radio group, switch and keyboard hints"></td>
    <td><img src=".github/assets/pattern-home.webp" alt="Home dashboard pattern: Console shell with sidebar, usage forecast chart, Limits, Models and Billing cards, requests and audit lists"></td>
  </tr>
  <tr>
    <td align="center"><sub>Showcase: actions &amp; inputs</sub></td>
    <td align="center"><sub>Pattern: home dashboard</sub></td>
  </tr>
</table>

## What's inside

| Category | Components (30) |
| --- | --- |
| Actions & inputs | Button, IconButton, SearchInput, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Kbd |
| Data & display | Card (Header, Title, Description, Content, Footer), Avatar, Badge, Table (Header, Body, Row, Head, Cell), Tabs, SegmentedControl, Progress, Skeleton, Spinner |
| Feedback & overlays | toast(), Toaster, Dialog, CommandMenu, Tooltip, EmptyState, Separator |
| App shell | ConsoleShell, Breadcrumbs, ThemeScript, ThemeSwitcher |

**Foundations in the showcase:** Color (88 semantic roles light/dark + 146 primitives, swatch per role), Typography (9 presets measured from rendered text), Shape & depth (6 radii, 9 shadows, 4 control heights), Motion (interactive tile + 16 tokens).

## Tech stack

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Sonner](https://sonner.emilkowal.ski) · [lucide-react](https://lucide.dev) · [Bun](https://bun.sh) workspaces · TypeScript

## Repository layout

```
.
├── packages/ui              @opencode-ds/ui: the design system
│   ├── DESIGN.md            tokens and rules (source of truth)
│   ├── scripts/             ds-theme (generator) and ds-validate (validator)
│   └── src/
│       ├── components/      30 components + *.meta.ts + motion/motion.css
│       ├── lib/             cn() with registered token vocabularies, generated tokens
│       └── styles/          generated theme and the package stylesheet
└── apps/docs                Next.js app: showcase (home) and Home dashboard pattern
    └── src/app/
        ├── _showcase/       hero, section shell, foundations, demos, registry
        └── patterns/        home
```

## Getting started

Requires [Bun](https://bun.sh) 1.4 or later.

```sh
bun install
bun run dev
```

Then open:

- `http://localhost:3000` — the showcase: hero, foundations, every component section (30 components in every state), Home dashboard pattern link. Dark by default like the Console; the header switches to the light scheme.
- `http://localhost:3000/patterns/home` — the Home dashboard screen built only from the package.

### Scripts

Run these from the repository root.

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the docs app |
| `bun run build` | Production build of the docs app |
| `bun run typecheck` | Type-checks the package and the app |
| `bun run lint` | ESLint, including the `@shadcn/lint` design rules |
| `bun run ds:theme` | Regenerates the theme after editing `DESIGN.md` |
| `bun run ds:validate` | Runs the design-system validator (`ds:ci` in CI) |

CI (`.github/workflows/ci.yml`) runs `ds:ci`, `typecheck`, `lint` and `build` on every push to `main` and every pull request.

## Using the package in an app

`@opencode-ds/ui` ships TypeScript source, so your bundler compiles it with your app.

1. Add the dependency: `"@opencode-ds/ui": "workspace:*"`.
2. In `next.config.ts`, add `transpilePackages: ["@opencode-ds/ui"]`.
3. Import the stylesheet once in `globals.css`, after Tailwind:
   ```css
   @import "tailwindcss";
   @import "@opencode-ds/ui/styles.css";
   ```
4. Load Inter (`next/font/google` with `--font-inter`) and mount `<Toaster />` and `<ThemeScript />` (defaults to dark, restores the saved scheme) in the root layout. Set `data-color-scheme="dark"` on `<html>` for the default scheme.
5. Import components from `@opencode-ds/ui/components/<name>`.

## Working on the design system

- **Tokens:** edit `packages/ui/DESIGN.md`, then run `bun run ds:theme`. Never edit `*.generated.*`; the validator fails if they drift from `DESIGN.md`.
- **Components:** add `packages/ui/src/components/<name>.tsx` + `<name>.meta.ts`, export it from the showcase registry, and give it a demo in `_showcase/demos.tsx`. Use role tokens only — no raw hex colors, no off-token arbitrary values in screens.
- **Before committing:** `bun run typecheck`, `bun run lint`, `bun run ds:validate`.

## Credits

- Design values (colors, type, radii, shadows, motion, component tones) are measured from the live OpenCode Console at [opencode.ai/console](https://opencode.ai/console) — the console's own `--v2-*` variables and rendered CSS.
- **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by [Julian Romli](https://github.com/julianromli) — repository layout (`packages/ui` + `apps/docs`), the `DESIGN.md` → generated theme pipeline, per-component `.meta.ts` files, validator/lint enforcement, showcase layout (sidebar, hero, section shell, grids, footer) and README structure are modelled on that project.
