# Archive — Design System, Visual Rules & Agent Workflow

> **Purpose:** Single source of truth for **Archive** UI architecture, color rules, typography, layout rhythm, shared primitives, Zustand state management, copy tone, and interactive simulations. Any AI coding agent or contributor editing existing components or adding new sections/pages MUST read and follow these rules before writing code.

---

## 0. Living Documentation Protocol (Mandatory Auto-Update Rule)

- **Automatic Sync Requirement:** Whenever an AI agent or contributor makes **any design, color, typography, spacing, layout, shared component, or state-management decision** (including removing sections/labels, changing toolbar controls, adjusting responsive alignment, or adding Zustand stores), you **MUST update both [docs/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) and [AGENTS.md](../AGENTS.md) within the same task before running final verification**.
- **User Corrections Capture:** If a user corrects visual polish (spacing, borders, contrast, clutter, tone, wording), record the finalized invariant in Section 1–9 below immediately so future turns never reintroduce the reverted behavior.
- **Factuality Rule:** Never leave stale component names, deprecated prop descriptions, or removed patterns documented as active.

---

## 1. Brand, Voice & Tone

- **Site Name:** `Archive` (never `The Architect` in visible copy).
- **Positioning:** A personal learning notebook sharing ideas, study notes, experiments, open questions, and builds along the way.
- **Voice Guidelines:**
  - Write from the perspective of an honest, curious learner sharing their journey.
  - Avoid boastful, authoritative, or "grand manifesto" phrasing (do not use phrases like "world-class", "cutting-edge", "mastery", or "architecting what comes next").
  - Do not include placeholder notice banners such as `"Sample Case Study — To be replaced with verified metrics"` on the home page.
  - **No Difficulty / Skill Tier Labels Anywhere:** Never render `Foundational`, `Intermediate`, `Advanced`, or `Research-level` badges, filter dropdowns, card footer links, or article header metadata across Home, `/journal`, or `/journal/[slug]`.

---

## 2. Theme & Surface Tokens (`src/app/globals.css`, `src/stores/useThemeStore.ts`)

- **Default Theme:** `dark` (`THEME_CONFIG.defaultTheme = 'dark'`, `storageKey: 'app-theme'`).
  - SSR/initial render prevents FOUC via `THEME_INIT_SCRIPT` in `src/app/layout.tsx` (`<html className="dark antialiased">`) and toggles via `AnimatedThemeToggler`.
- **No Greyish Section/Card Backgrounds:**
  - Light mode background MUST remain **pure white** (`--background: oklch(1 0 0)` / `#ffffff`).
  - Dark mode background MUST remain **pure black** (`--background: oklch(0 0 0)` / `#000000`).
  - Use `bg-background` on home section wrappers, bento cards, journal/project/research cards, selector strips, stacked header panels, and interactive frames. Do NOT add off-white, grey-tinted (`bg-muted/30`, `bg-neutral-*`, `bg-zinc-*`, `bg-slate-*`, `bg-[var(--bg-surface)]`) fills on cards or sections.
  - **Visual Separation & Canonical Tailwind v4 Classes:** Visual separation comes from crisp `1px` structural borders (`border-border` / `border-rule`) and spacing/typography hierarchy rather than filled grey containers. Always use canonical Tailwind v4 classes — use registered `@theme inline` tokens (`text-ink`, `text-muted-ink`, `text-subtle`, `border-rule`, `divide-rule`, `bg-rule`, `fill-subtle`, `fill-muted-ink`, `fill-brass`, `accent-blueprint`), Tailwind v4 shorthand `-(...)` for dynamic/unregistered CSS variables (`border-(--border-strong)`, `text-(--domain-accent)`), and scale utilities (`max-w-350`, `h-0.5`, `w-0.5`, `wrap-break-word`) instead of `[var(--...)]` or arbitrary pixel brackets so `tailwindcss(suggestCanonicalClasses)` stays clean.

---

## 3. Five-Color Topic System (`src/lib/content/palette.ts`, `src/app/globals.css`)

- **Hard Maximum = 5 Accent Colors Across the Entire Website** (matching the 5 domain topics in `DOMAINS` in `src/lib/content/taxonomy.ts`):

| Topic (`DomainId`)         | CSS Token            | Soft Tint Token           | Light Hex | Dark Hex  |
| -------------------------- | -------------------- | ------------------------- | --------- | --------- |
| `intelligence-computation` | `var(--wave-violet)` | `var(--wave-violet-soft)` | `#7e22ce` | `#c084fc` |
| `quantum-information`      | `var(--wave-rose)`   | `var(--wave-rose-soft)`   | `#e11d48` | `#fe8497` |
| `physics-mathematics`      | `var(--wave-gold)`   | `var(--wave-gold-soft)`   | `#ca8a04` | `#facc15` |
| `robotics-autonomous`      | `var(--wave-lime)`   | `var(--wave-lime-soft)`   | `#4d7c0f` | `#84cc16` |
| `astronomy-space`          | `var(--wave-orange)` | `var(--wave-orange-soft)` | `#ea580c` | `#fb923c` |

- **No Blue UI Accents:** Never use blue colors (`blue-*`, `#1d4ed8`, `#3b82f6`, etc.) for buttons, links, cards, tags, borders, or text anywhere across the site. (The only exception is `WaveAnimation.tsx` backdrop particle stops.)
- **No Extra Accent Colors:** Never introduce a 6th accent color (no teal, cyan, indigo, emerald, etc. outside those 5 tokens).

### Critical Rule: Colors Only in Drawings/Simulations and "What I love learning about"

- **Monochrome Everywhere Else in Text & Chrome:**
  - All text, headings, domain/category labels, `Read ↗` links, card borders, filter selects/popovers, TOC highlights, progress bars, `Stack` rows, MDX callout titles, and action buttons across **Latest notes & learnings** (`RecentObservationsSection.tsx`), **What I'm working on** (`SelectedWorkSection.tsx` text/stack), `/journal`, `/projects`, `/research`, `/about`, and `404` MUST stay **monochrome** (`text-foreground`, `text-muted-ink`, `text-subtle`, `border-rule`, `hover:border-(--border-strong)`).
- **Exception 1 — "What I love learning about" (`DomainsIndex.tsx` & `DomainInteractivePlate.tsx`):**
  - Retains topic colors for active index (`01..05`), `w-0.5` side border, subfield tag hovers (`--domain-accent`), plate code header, hairline `2px` scroll progress rail, and slider `accentColor`, ensuring tags inside a domain row share the exact same domain color as its side border/index.
- **Exception 2 — Drawings, Charts & Simulations:**
  - Canvas/WebGL simulations (`WaveAnimation.tsx`, `SimulationBackdrop.tsx`, `DomainInteractivePlate.tsx`, `ProjectInteractivePreview.tsx`), animated SVG architecture/sequence diagrams (`src/components/diagrams/*`), SVG scientific plots (`InteractiveChart.tsx`, `scientific/*`), `LearningTrajectory.tsx` curiosity dots, and decorative schematics (`Footer.tsx` SVG frieze) may render colors from `WAVE_SPECTRUM_HEX` / `var(--wave-*)`.

---

## 4. Typography, Casing & Spacing

- **Font Stack (`src/app/layout.tsx`, `src/app/globals.css`):**
  - **Sans (`font-sans`):** `Inter Variable` (default UI, headings, body copy).
  - **Serif (`font-serif`):** `Lora` (`400`, `500`, `400-italic` — italic editorial accents in `HeroSection`, `PhilosophyBridge`, `ClosingStatementSection`, research questions, About pull-quote).
  - **Mono (`font-mono`):** `ui-monospace` (indices `01..05`, dates, reading time, code labels `PRJ-01`, `from — to` periods, focus strings, formulas, `⌘K`).
- **Page Container:** Standard horizontal shell is `mx-auto max-w-350 px-4 sm:px-6 lg:px-10` (Tailwind v4 equivalent of `1400px`).
- **Casing Discipline (Minimal & Professional):**
  - Use **sentence case** (or natural Title Case where appropriate) for section eyebrows, card headers, navigation items, tags, filter labels, and buttons.
  - **Never force `uppercase` + wide `tracking-widest`** in UI eyebrows, `<SectionHeader />`, navbar items, footer headers, card metadata, or `Read` / `Read notes` links. (Short monospaced identifiers like `PRJ-01` or `404` are acceptable.)
  - **Never use the section-sign symbol (`§`)** in prose, headings, citations, or reference lists—always write `Section` or `Sections` (for example, `Sections 2.1–2.2`, `Section 1.3.7`).
- **Text Proportion & Alignment:**
  - Constrain headers/quotes gracefully (`max-w-xl` in hero, `max-w-lg` in closing/bridge, `max-w-md` on left footer intro, `max-w-2xl` on full-width section headers). Keep all subtitles **concise and capped at `<= 2 lines` (`line-clamp-2`)**.
  - **Always use justified alignment (`text-justify`) with auto-hyphenation and safe inline-code wrapping** across multi-line body prose, paragraphs (`.architect-prose`), lists, blockquotes, card excerpts, domain summaries, callouts, resume summaries, and detail narratives (`text-align: justify; text-justify: auto; text-align-last: left; hyphens: auto; hyphenate-limit-chars: 5 2 2; overflow-wrap: break-word;`, plus `overflow-wrap: anywhere;` on inline `:not(pre) > code`). Avoid unbreakable slash-joined compound tokens (`a/b` → `a and b`) in justified prose and never combine `text-wrap: pretty` or `line-clamp-*` with `text-justify`.
  - Centered display blocks (`HeroSection`, `PhilosophyBridge`, `ClosingStatementSection`, `EmptyStatePlaceholder`) remain centered.
- **Internal Segment Breathing Room:**
  - Avoid cramped `mt-0.5` / `mt-2` vertical packing between stacked resume or list segments (`title` → `organization` `mt-1.5`, header → `summary` `mt-4`, `summary` → `focus` `mt-4`, entries `py-8`).

---

## 5. Page Layouts, Navigation & Footer Conventions

### Navigation & Global Chrome

- **Navbar (`src/components/navigation/Navbar.tsx`):**
  - Container: `mx-auto max-w-350 px-4 sm:px-6 lg:px-10`, height `h-16`.
  - **Left group (`gap-8`):** Brand (`SplinePointer` + serif italic `Archive`) + desktop nav links (`h-9 items-center leading-none`).
  - **Exact Nav Order:** `About` → `Journal` → `Projects` → `Research`.
  - **Right group (`gap-2 md:gap-3`):** Search button (`h-9`, circular `w-9` icon on `< sm`, `sm:w-52` `Search...` + `⌘K` pill on `sm:`+) + `AnimatedThemeToggler` (`h-9 w-9`) + mobile drawer button (`md:hidden`).
  - **Mobile Drawer:** Fixed full-width overlay beneath the `h-16` header (`bg-background`, translucent backdrop, hairline-divided `min-h-12` links, closes on Escape/route change/backdrop click) so opening the menu never shifts page flow.
  - Wired cleanly to `useUiStore` (`searchOpen`, `mobileMenuOpen`).
- **Search Modal (`src/components/navigation/SearchCommandPalette.tsx`):**
  - Pure `bg-background` container (`rounded-2xl border border-border shadow-2xl`) over a blurred backdrop — zero grey slab rows.
  - Keyboard-safe mobile sizing (`p-3 pt-4 sm:px-4 sm:pt-24`, `max-h-[calc(100dvh-2rem)] flex flex-col`, `text-base sm:text-sm` input to prevent iOS Safari zoom, keyboard shortcut hint hidden on `< sm`).
  - Compact top search header, hairline underline filter tabs (`border-b-2`, sentence case), single-line idle rows (`slice(0, 7)`), `line-clamp-1` subtitle shown only when actively querying, rounded hover/active highlights (`rounded-full` idle / `rounded-2xl` 2-line), hidden scrollbars (`.no-scrollbar` defined in `globals.css`), and `FolderBookmark` (never `FolderKanban`) for `Project` items.

### Home Page Sections

Exact vertical order in `src/app/page.tsx`: `HeroSection` → `PhilosophyBridge` → `DomainsIndex` → `SelectedWorkSection` → `RecentObservationsSection` → `ClosingStatementSection`.

- **Hero Section (`HeroSection.tsx`):** Responsive plume proportioning (`h-125 sm:h-155`), centered copy in `h-[58%] pt-6 sm:h-2/3 sm:pt-14`, 2-line `<h1>` (`Learning in the open.` serif italic / `Building what I love.`), `max-w-xl sm:line-clamp-2` subtitle, `View Work ↗` (outline) + `Read Notes` (primary) `h-9` pill CTAs, bottom gradient fade (`h-20 sm:h-24`), and `<WaveAnimation waveSpeed={1.2} waveIntensity={10} pointSize={2.6} gridDistance={2} />` positioned below text (`top-22 sm:top-35`).
- **Philosophy Bridge (`PhilosophyBridge.tsx`):** Overlapping card (`-mt-6 lg:-mt-10 max-w-5xl rounded-xl border border-rule bg-background shadow-xs`) split `divide-y lg:grid-cols-12 lg:divide-x lg:divide-y-0` (`p-5 sm:p-7`): left centered serif blockquote (`Why I keep this`), right 5-pillar hairline `<dl>` (`What I love exploring`: `Intelligence`, `Reality`, `Computation`, `Engineering`, `Exploration`).
- **What I love learning about (`DomainsIndex.tsx`):** Uses a **native sticky scroll-driven progression across all viewports** — **no `onMouseEnter` hover switching** and no wheel-event hijacking. Desktop (`lg:`, `42vh` per topic, `100svh - 4rem + 210vh` runway) pairs the 7-column expanding editorial accordion (`01 → 05`) with the 5-column interactive plate. Mobile/tablet (`< lg`, `34vh` per topic, `100svh - 4rem + 170vh` runway) renders a compact single-stage sticky view so everything fits inside `calc(100svh - 4rem)`: `<SectionHeader />`, a minimal horizontal 5-tab `01..05` stepper (`role="tablist"`, showing short topic titles on `sm:`+), and the single shared live `<DomainInteractivePlate />` card (`h-48 sm:h-56 lg:h-60`) with the active domain title, summary, and `Read Notes ↗` / `Research` CTAs. Tapping any topic on desktop or mobile smoothly scrolls to its band midpoint.
- **What I'm working on (`SelectedWorkSection.tsx`):** Returns `null` when there are 0 projects. When `projects.length > 1`, desktop (`lg:`) shows the selector strip (`grid-cols-2` / `grid-cols-3`) above the 5/7 workbench split (Live Simulation/Stack left, Identity + Narrative + Controls right), and mobile/tablet (`< lg`) shows a matching `role="tablist"` switcher (`code` + truncated `title`, active `2px` bottom rule). When `projects.length === 1`, redundant switcher strips and `Prev`/`Next` controls are hidden. Uses CSS Grid ordering with **zero duplicate DOM** so mobile flows **1. Project Identity → 2. Live Simulation / Stack (`min-h-52.5`) → 3. Narrative & Actions**.
- **Latest notes & learnings (`RecentObservationsSection.tsx`):** Renders up to the 6 latest published entries using the shared `<JournalNoteCard />` component (`grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3`, `p-5 sm:p-7`) with a `View all notes →` action link, zero card hashtags, and zero difficulty tags. When no published notes exist, renders `<EmptyStatePlaceholder />` (`BookOpen`, `"No journal notes yet"`). (`SelectedWorkSection.tsx` returns `null` when no projects exist.)
- **Closing Statement (`ClosingStatementSection.tsx`):** Live `<SimulationBackdrop />` with radial + top/bottom fades, centered `Along the way` label, 2-line display `<h2>` (`Still curious, still learning.` serif italic / `One note and build at a time.`), `max-w-lg line-clamp-2` subtitle, and `Read Notes →` (primary) + `About` (outline) `h-9` pill CTAs.
- **Footer (`Footer.tsx`):**
  - Top grid (`lg:grid-cols-12`): Left (`<SectionHeader bordered={false} className="max-w-md" />` + `Read Notes ↗` / `Research` `h-9` CTAs); Right (`Archive`, `Disciplines`, `Channels` — `Channels` becomes a horizontal bordered row on `< sm`).
  - `Archive` link order MUST match Navbar (`About` → `Journal` → `Projects` → `Research`); **no visible RSS link in Footer** (`/feed.xml` route remains active for RSS feeds/tests).
  - Full-bleed horizon SVG frieze (`border-b border-border` outside `max-w-350`, `h-auto w-full sm:h-36 lg:h-40`) + concise colophon (hides `· Always a work in progress.` on `< sm`) + `Back to top ↑` (icon-only `w-9` circle on `< sm`, pill on `sm:`+).
- **Not Found (`src/app/not-found.tsx`):** Minimal left-aligned `404 · Not found` monochrome view with `← Home` (primary) and `Journal` (outline) `h-9` pill CTAs.

### Journal, Projects & Research Pages

- **Shared Borderless Explorer Toolbar (`src/components/shared/ExplorerToolbar.tsx`):**
  - Used across `/journal` (`JournalExplorer.tsx`), `/projects` (`ProjectExplorer.tsx`), and `/research` (`ResearchExplorer.tsx`), inspired by the clean `moodboard` `LinkBrowser` pattern.
  - **No outer toolbar wrapper border or divider lines inside the toolbar bar** — controls sit directly on `bg-background`.
  - **Top bar:** Full-width `h-9` pill Search input (`text-base sm:text-sm` to avoid iOS zoom, clear `X` button) on the left + balanced `Filters` popover trigger (`ListFilter`, active count badge, rotating `ChevronDown`) and `Sort` `CompactSelect` dropdown (`flex-1 sm:w-40.5 sm:flex-none`) on the right.
  - **Viewport-safe popover alignment:** Anchor the `Filters` popover `left-0 sm:left-auto sm:right-0` (`w-[calc(100vw-2rem)] max-w-80 max-h-[min(78dvh,34rem)] overflow-y-auto`) so it never clips off the left edge on mobile viewports.
  - **Inside `Filters` popover:** Domain-specific multi-selects (`FilterMultiSelect` with entry counts), `CompactSelect` year selectors, and segmented monochrome Status pills. (Bookmarks and Research `Type` / `classification` filters are completely removed everywhere.)
  - **Below bar:** Quiet summary (`Showing X of Y ...`) + dismissible active filter chips (`×`) + `Reset` action when filtered.
- **Shared Empty State Placeholder (`src/components/shared/EmptyStatePlaceholder.tsx`):**
  - Used across `/journal` (`BookOpen`), `/projects` (`FolderBookmark`), and `/research` (`FlaskConical`), adapted from the `moodboard` dashed empty-state card pattern to pure `bg-background` and monochrome tokens.
  - Renders a centered `rounded-xl border border-dashed border-rule bg-background px-6 py-14 text-center` frame with a bordered `h-11 w-11 rounded-xl` monochrome icon box (no greyish fill), `<h2>` title, short `max-w-sm` secondary description, and optional `action` slot.
  - Distinguishes **true empty** (`entries.length === 0` / `projects.length === 0` — humble placeholder copy such as `"No journal notes yet"` / `"No projects yet"` / `"No research notes yet"` with no `Clear Filters` button) from **filtered empty** (`filtered.length === 0` with items present — `"No matching ..."` copy plus an outline `Clear Filters` `Button`).
- **Journal Page Rules (`JournalExplorer.tsx` + `JournalNoteCard.tsx`):**
  - **No Featured Monograph / Structured Learning Paths banner** at the top of `/journal`.
  - **No separate `"Browse by Topic"` 16-card grid** at the bottom — all 16 topics live inside the `Topic` multi-select filter in `Filters` (preserving `?category=` and `?domain=` deep-links).
  - **No `#hashtags` rendered on Journal cards** (`JournalNoteCard.tsx`): keep `#tags` indexed in internal search and rendered exclusively inside the note detail sidebar (`ArticleReaderShell.tsx`).
  - **`JournalNoteCard` footer:** Read time only on the left (`entry.readingTime`, no domain name suffix) and `Read ↗` `<Link>` on the right (`hover:underline underline-offset-4` + `ARROW_MOTION.upRight`).
- **Curated Books (`/journal/books`, `/journal/books/[slug]`, `src/constants/books.constant.ts`, `src/types/books.ts`, `src/lib/content/books.ts`):**
  - Linked directly in the primary Navbar (`About → Journal → Books → Projects → Research`) rather than adding a side button to `/journal`'s `<SectionHeader />`.
  - Books group existing journal note slugs into ordered chapters (`01`, `02`, ...) so a single note can appear across multiple books without duplicating MDX files.
  - Book cards (`/journal/books`) and chapter note lists (`/journal/books/[slug]`) use pure `bg-background`, `rounded-xl border border-rule`, `divide-y divide-rule`, full unclipped descriptions/subtitles, and centered `tabular-nums` indices.
  - Clicking a note inside a book opens `/journal/[slug]?book=[bookSlug]`, keeping the standard journal article header unchanged while providing book-ordered `Previous in book` / `Next in book` navigation across chapter boundaries.
- **Journal, Project & Research Detail Reading Rules (`ArticleReaderShell.tsx`, `TableOfContents.tsx`, `journal/[slug]/page.tsx`, `projects/[slug]/page.tsx`, `research/[slug]/page.tsx`, `mdx/*`, `scientific/*`):**
  - **Shared reader shell across all three detail routes:** `ArticleReaderShell` (`lg:col-span-8 xl:col-span-9` main column capped at `mx-auto max-w-[74ch]`, `lg:col-span-4 xl:col-span-3` slim sticky sidebar, fixed `2px` reading progress bar) powers Journal, Projects, and Research via optional `backHref`, `backLabel`, `tagsHrefPrefix` (`null` for static pills when an explorer lacks `?q=` URL sync), and `sidebarSection` props.
  - **No duplicate metadata or repeated body summaries on Projects & Research details:** Keep domain/category once in the breadcrumb, and put `code`/`status`/`year`/`readingTime` (plus inline `Source ↗` / `Demo ↗` links on Projects) or `status`/`date`/`updatedAt`/`readingTime` (on Research) inside one symmetrical `border-y py-4` header metadata band. Omit sidebar key-value `<dl>` specification/details tables, bulky stacked repo buttons, header `Problem`/`Approach` summary boxes (already covered in MDX), and cramped sidebar `Methodology summary` paragraphs. Keep Research's italic serif `Core question` blockquote directly above the MDX body, keep Project `Stack` as dot-separated monospace in `sidebarSection`, keep `Topics` (`tags`) monochrome on `bg-background`, and render `Previous / Next` navigation below the body using `getAdjacentProjectEntries` / `getAdjacentResearchEntries`.
  - **No manual Width toggle or Bookmark feature anywhere** (`Compact | Standard | Wide`, `Bookmark` / `Saved`, and the `Bookmarks` filter toggle in `/journal` are all removed, along with `useReaderStore` and `useBookmarksStore`).
  - **Clean-Removal Rule:** Whenever a feature or UI field is removed, remove **every** associated filter, store, hydration call, test, and doc entry across the entire website — never leave orphaned controls behind.
  - **No duplicate desktop TOC & no vertical sidebar divider:** Render `<TableOfContents variant="mobile" />` above article content (`lg:hidden`) and `<TableOfContents variant="desktop" />` inside the right sticky sidebar (`hidden lg:block`, pure whitespace separation — no `lg:border-l` line), titled **`On this page`** (never `ON THIS PLATE`).
  - **No `uppercase` UI text anywhere** across detail pages, TOC, MDX blocks, code headers, tables, or scientific explorers.
  - **Minimal pure-surface content blocks:** Remove greyish header strips (`bg-[var(--bg-sunken)]`, `bg-[var(--bg-surface)]`) across detail components. Keep `EquationBlock` inside a crisp `rounded-xl border border-rule bg-background` frame matching the interactive visualizers (with `.equation-body .katex-display` borderless inside and an icon-only `CopyButton`). Keep `InteractiveChart` unboxed with non-italic upright stacked `title` + `subtitle` above the plot (`.architect-prose figcaption { font-style: normal; }`). Keep `ReferenceList` (no top divider line above `References`), `MermaidDiagram`, `ComparisonTable`, `Callouts`, `Connected entries` (hairline-divided list with title + category `↗`), `Revision log`, and `Previous/Next note` navigation borderless/box-free on pure `bg-background`. Keep header metadata band padding symmetrical (`border-y py-4`). Remove `Sample` header pills from detail headers.
  - **Animated Workflow Diagrams (`AnimatedWorkflowDiagram.tsx`, `src/components/diagrams/*`):** Never render static `<MermaidDiagram>` flowcharts for workflows, protocols, circuits, or system architectures. Always use `<AnimatedWorkflowDiagram>` (or a dedicated animated SVG diagram in `src/components/diagrams/*` modeled on `AuthKitArchitectureDiagram.tsx`) featuring a `rounded-2xl border border-rule bg-background` frame, `Pause`/`Resume` toggle, `requestAnimationFrame` traveling signal dot, clickable nodes and step indicators with live detail readout, `--wave-*` accents, and `useReducedMotion` support.
  - **KaTeX version alignment (`src/lib/mdx/rehypeNormalizeKatex.ts`):** `rehype-katex` bundles KaTeX `0.16.x` while `layout.tsx` imports KaTeX `0.19.x` CSS (`katex-`-prefixed class names). Always keep `rehypeNormalizeKatex` immediately after `rehypeKatex` in `MdxContent.tsx` so inline/display fractions never lose sizing metrics or overlap.
  - **Mandatory Post-Note Proofreading Checklist:** After adding or editing any `.mdx` note, always proofread all notes to verify: (1) **zero raw LaTeX (`$...$` or `\...`) in `##` / `###` headings** and **zero raw `^`/`_`/`\` math in YAML frontmatter (`subtitle`, `excerpt`) or JSX string props (`caption`, `note`, `title`, `AnimatedWorkflowDiagram` `nodes`/`edges` strings)** where KaTeX does not run — use clean Unicode (`ℂⁿ`, `ℝ³`, `†`, `φ`, `²`, `ᵐ¹`, `₀`, `≈`) or plain text so `TableOfContents` (`On this page`), cards, captions, and diagrams render cleanly, (2) **zero `§` symbols**, (3) **balanced `$` / `$$` delimiters and valid MDX component names**, and (4) **mathematical and factual accuracy** across all derivations and worked examples.
- **Research Page Card Rules (`ResearchExplorer.tsx`):**
  - Separate the left metadata column (`lg:col-span-4`) and right content column (`lg:col-span-8`) with a full-height hairline divider (`divide-y divide-rule lg:divide-x lg:divide-y-0`) on pure `bg-background`.
  - Keep the left metadata column minimal: domain title + monospace date (`tabular-nums`) at top, and a single bordered monochrome `FlaskConical` + status pill (`rounded-full border border-rule bg-background px-3 py-1`) at the bottom (no `classification` / `Personal Research Exploration` pill and no `Sample` pill on cards).
  - Label the quoted prompt **`Core question`** (universal across all research entries), **omit `#tags` from cards** (keep tags indexed inside internal search), and align `Read notes ↗` to the bottom-right (`justify-end`).
- **Projects Page Card Rules (`ProjectExplorer.tsx`):**
  - Separate left (`lg:col-span-4`, `bg-background bg-dots`) and right (`lg:col-span-8`, `bg-background`) columns with a full-height vertical hairline (`divide-y divide-rule lg:divide-x lg:divide-y-0`).
  - Left column shows **only** project code (`PRJ-01`), year (`tabular-nums`), title, and `line-clamp-2` subtitle — **no domain/status line and no `Sample Project` pill**.
  - Right column uses a hairline-divided `<dl>` spec list (`sm:grid-cols-[148px_1fr]`) for **`What sparked it`**, **`How I approached it`**, and **`Technologies`** (dot-separated inline clickable monospace filter buttons, no pill borders), with **icon-only `h-9 w-9` circular buttons** (`GitBranch` Source, `ExternalLink` Demo when present, primary `ArrowUpRight` Read notes with `aria-label` + `title` tooltips) anchored on the bottom-right of the `Technologies` row (no visible reading-time footer).

### About Page Rules (`src/app/about/page.tsx`)

- **Top Personal Philosophy Section:** Full-width layout containing the serif blockquote and paragraphs directly across the section (`border-b border-rule py-12`) — **no side-by-side decorative diagram card**.
- **Trajectory Module (`LearningTrajectory.tsx`):** Both `01 · What I've studied & practiced` and `02 · Where curiosity is pulling me` include balanced symmetric `h-16` animated SVG progress/constellation tracks above equalized vertical rows so neither column has trailing empty vertical voids.
- **Education & Experience (`ResumeSection.tsx`):**
  - Render **one after another in sequential vertical sections** (Education first, Experience second — NEVER side-by-side in one row).
  - Each section uses `<SectionHeader bordered={false} />` (`lg:col-span-4`) paired with a hairline-divided vertical list of `ResumeEntry` items (`lg:col-span-8`), pure monochrome text with zero boxed cards (`bg-background`), `title`, `organization` (with optional `employmentType` and `location` dot-separated), `from — to` (`tabular-nums`), optional `summary` paragraph, optional `highlights` bulleted list (`list-disc pl-5 marker:text-subtle`), and optional monochrome `focus` summary with balanced segment spacing (`py-8`, `mt-1.5`, `mt-4`).
- **Removed Sections:** Keep `"Tools I enjoy working with"` and `"Notes & Builds"` removed from About; retain `SayHelloSection` (`SimulationBackdrop` + email/GitHub/LinkedIn directory rows).

---

## 6. Shared UI Primitives & State Management (Mandatory Reuse)

### A. `<SectionHeader />` (`src/components/ui/SectionHeader.tsx`)

All section and top-of-page headers MUST use `<SectionHeader />` (`section`, `title`, `subtitle?`, stacked vertically). Do not duplicate custom heading+eyebrow+subtitle wrappers.

### B. Uniform Buttons & Animated Arrows (`src/components/ui/button.tsx`)

- Use `Button` / `buttonClassName` (`h-9 rounded-full`) with concise **1–2 word** labels (`Read Notes`, `View Work`, `Research`, `Source`, `Demo`, `Run`, `Load More`).
- Apply `ARROW_MOTION` (`upRight`, `right`, `left`, `up`) alongside `group` on every clickable button/link containing a directional arrow icon.

### C. Scrollbar-Free Equal-Row Lists (`SelectedWorkSection.tsx`)

- Avoid visible inner scrollbars inside home cards/panels (`grid flex-1 auto-rows-fr divide-y`, `.no-scrollbar` where popover overflow is necessary).

### D. Zustand State Management (`src/stores/`)

Use `zustand` (`^5.1.0`) for all cross-component, persistent, or session-shared UI state — **never hand-roll `window.dispatchEvent(new Event(...))` or duplicated `useSyncExternalStore` wrappers**:

- `src/stores/useThemeStore.ts` — Theme state & `'app-theme'` `localStorage` persistence via explicit `hydrateTheme()` called inside `<ThemeProvider />` (exposed cleanly via `useTheme()`).
- `src/stores/useUiStore.ts` — In-memory global `searchOpen` command palette and `mobileMenuOpen` navigation drawer states.
- `src/stores/useExplorerStore.ts` — In-memory filter, query, and sort states (`useJournalExplorerStore`, `useProjectExplorerStore`, `useResearchExplorerStore`) preserving selections across client navigation while syncing incoming URL query params.
- **React 19 Selector Rule:** Always subscribe with granular primitive selectors (`useStore(s => s.field)`) or `useShallow` (`zustand/react/shallow`) so snapshots stay cached cleanly.

### E. Three.js, React 19 & Next.js 16 Guardrails

- **Three.js Timing (`WaveAnimation.tsx`):** Always use `THREE.Timer` (`timer.connect(document)`, `timer.update(timestamp)`, `timer.getElapsed()`, `timer.dispose()`) — NEVER deprecated `THREE.Clock`.
- **Root Smooth Scroll & Mobile Overflow Safety (`src/app/layout.tsx`, `src/app/globals.css`):** Keep `data-scroll-behavior="smooth"` and `id="theme-init"` on the SSR layout, paired with `scroll-behavior: smooth` and the `.no-scrollbar` utility in `src/app/globals.css`, `min-h-dvh` on `<body>`, `min-w-0 flex-1 overflow-x-clip` on `<main>` (preserving `position: sticky`), and `min-w-0` on grid/flex columns holding prose, code, tables, or math. On `< sm` mobile viewports, tighten card/panel padding (`p-4 sm:p-6 lg:p-8`), collapse secondary action labels to icon-only `h-9 w-9` buttons (e.g., `DomainsIndex` row `Archive ↗`), stack `ProjectExplorer` `Technologies` above action icons, and keep `HeroSection` / `DomainInteractivePlate` / `SelectedWorkSection` / MDX media cleanly bounded with zero horizontal overflow.
- **Reconciliation & DevTools Stability:** Do not wrap synchronous `'use client'` canvas components in redundant `<Suspense>` boundaries, keep `<ThemeProvider />` as a zero-children leaf sibling inside `RootLayout` (`src/app/layout.tsx`) rather than wrapping Server Component `children`, toggle theme icons via CSS `hidden dark:block` / `block dark:hidden` rather than unmounting inside `flushSync`, and key all conditional sibling subtrees explicitly.

---

## 7. Pre-Edit Checklist for AI Agents

Before modifying or adding UI in this repository:

1. **Color scope check:** Are colors restricted strictly to drawings/simulations (`WAVE_SPECTRUM_HEX` / `var(--wave-*)`) and `"What I love learning about"` (`DomainsIndex.tsx` / `DomainInteractivePlate.tsx`), with monochrome everywhere else and zero blue / 6th accent colors?
2. **Surface & Borderless Toolbar check:** Do cards/sections use `bg-background` (no greyish fills), and do `ExplorerToolbar` search/filter/sort bars remain borderless without outer container boxes?
3. **Header, Card & Button check:** Am I reusing `<SectionHeader />`, `<JournalNoteCard />`, `<ExplorerToolbar />`, `<EmptyStatePlaceholder />`, `<ResumeSection />`, `buttonClassName` (`h-9`), and `ARROW_MOTION`?
4. **Difficulty & Tag Discipline check:** Did I ensure NO difficulty labels (`Foundational`/`Intermediate`/`Advanced`), NO journal card `#tags`, and NO Featured Monograph / Browse by Topic banners appear?
5. **Typography & Alignment check:** Sentence/title case (no `uppercase`), subtitles `<= 2 lines` (`line-clamp-2`), multi-line body prose justified (`text-justify` with `hyphens: auto` and `overflow-wrap: anywhere` on inline `code`, WITHOUT `text-wrap: pretty` or `line-clamp-*`), and balanced spacing between segments?
6. **State & Tech check:** Am I using Zustand (`src/stores/*` with client `hydrateTheme()` for `useThemeStore` and `useShallow` / atomic selectors), `THREE.Timer`, and `data-scroll-behavior="smooth"`?
7. **Doc Sync check:** Did I update `docs/DESIGN_SYSTEM.md` and `AGENTS.md` if any pattern, convention, component, or store changed?

---

## 8. Mandatory Verification Commands

After any code, state, or style edit, run sequentially in Windows PowerShell (`;` separated, checking `$LASTEXITCODE`):

```powershell
npx prettier --write "<edited files>"; if ($LASTEXITCODE -eq 0) { npm run typecheck }; if ($LASTEXITCODE -eq 0) { npm run lint }; if ($LASTEXITCODE -eq 0) { npm test }; if ($LASTEXITCODE -eq 0) { npm run build }
```
