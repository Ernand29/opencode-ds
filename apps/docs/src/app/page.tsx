import { ArrowUpRight, Github } from "lucide-react";
import { ThemeSwitcher } from "@opencode-ds/ui/components/theme-switcher";
import { foundationLinks, patternLinks, sections } from "./_showcase/registry";
import { ShowcaseSection } from "./_showcase/showcase-grid";
import { Foundations } from "./_showcase/foundations";
import { Hero } from "./_showcase/hero";

function NavLabel({ children }: { children: React.ReactNode }) {
  return <span className="px-2 pb-1 text-caption text-content-faint">{children}</span>;
}

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-page bg-surface-base text-body text-content-base">
      <aside className="sticky top-0 flex h-dvh w-64 shrink-0 flex-col border-r border-border-muted bg-surface-deep">
        <div className="flex h-14 shrink-0 items-center gap-2.5 px-4">
          <span className="grid size-5 shrink-0 place-items-center rounded-sm bg-surface-contrast font-mono text-caption font-semibold leading-none text-content-base">{">_"}</span>
          <span className="truncate text-heading text-content-base">OpenCode Console</span>
        </div>
        <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-6">
          <nav aria-label="Foundations" className="flex flex-col gap-0.5">
            <NavLabel>Foundations</NavLabel>
            {foundationLinks.map((l) => <a key={l.href} href={l.href} className="rounded-md px-2 py-1.5 text-label text-content-muted transition-colors hover:bg-overlay-hover hover:text-content-base">{l.label}</a>)}
          </nav>
          <nav aria-label="Components" className="flex flex-col gap-0.5">
            <NavLabel>Components</NavLabel>
            {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-md px-2 py-1.5 text-label text-content-muted transition-colors hover:bg-overlay-hover hover:text-content-base">{s.title}</a>)}
          </nav>
          <nav aria-label="Patterns" className="flex flex-col gap-0.5">
            <NavLabel>Patterns</NavLabel>
            {patternLinks.map((p) => <a key={p.href} href={p.href} className="flex items-center justify-between rounded-md px-2 py-1.5 text-label text-content-muted transition-colors hover:bg-overlay-hover hover:text-content-base">{p.label}<ArrowUpRight className="size-3.5 text-content-faint" /></a>)}
          </nav>
          <div className="px-2 text-body-sm text-content-faint">Every component ships with a <span className="font-mono">.meta.ts</span>: when not to use it, what to use instead and a canonical example.</div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-border-muted bg-surface-base">
          <div className="flex h-14 w-full items-center justify-end gap-2 px-4 md:px-6">
            <div className="mr-9 flex translate-y-2 items-center gap-2">
              <a href="https://github.com/Ernand29/opencode-ds" target="_blank" rel="noreferrer" aria-label="View on GitHub" className="inline-flex size-8 items-center justify-center rounded-md border border-border-base bg-surface-button-neutral text-icon-muted shadow-button-neutral outline-none transition-colors hover:bg-overlay-hover hover:text-icon-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus">
                <Github className="size-4" />
              </a>
              <ThemeSwitcher />
            </div>
          </div>
        </header>

        <main id="top" className="flex min-w-0 flex-1 flex-col">
          <Hero />
          <Foundations />
          {sections.map((s) => <ShowcaseSection key={s.id} section={s} />)}
          <footer className="flex flex-col gap-2 border-t border-border-muted px-6 py-10 text-body-sm text-content-muted md:flex-row md:justify-between md:px-10">
            <p className="max-w-2xl">Unofficial. Not affiliated with or endorsed by OpenCode. Tokens measured from the live console at opencode.ai/console.</p>
            <p className="shrink-0">Layout after <a href="https://github.com/julianromli/geist-ds" className="text-content-accent hover:underline">geist-ds</a></p>
          </footer>
        </main>
      </div>
    </div>
  );
}
