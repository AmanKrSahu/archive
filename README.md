# Archive

An intellectual archive, research journal, and engineering portfolio documenting explorations across intelligence, quantum information, physics, mathematics, robotics, and space engineering.

## Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 with pure white light / pure black dark surfaces (default `dark`) and a strict 5-color domain spectrum
- **State:** Zustand (`useThemeStore`, `useUiStore`, `useExplorerStore`)
- **Publishing Engine:** MDX (`next-mdx-remote/rsc`), `remark-math`, `remark-gfm`, `rehype-katex`, `rehypeNormalizeKatex`, `rehype-slug`, KaTeX, Shiki, Mermaid, Recharts, Three.js (`THREE.Timer`)
- **Validation & Testing:** Zod content/env schemas, Vitest + React Testing Library, ESLint, Prettier

## Design Docs

See [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) and [AGENTS.md](./AGENTS.md) for the full visual system, layout conventions, responsive rules, and engineering invariants.

## Architecture

- `src/content/journal/` — Long-form MDX learning notes & derivations (currently empty, ready for real entries)
- `src/content/research/` — Research notes (`Exploring`, `Literature Review`, `In Progress`, `Experimenting`, `Completed`, `Published`; currently empty)
- `src/content/projects/` — Project case studies (currently includes `authkit`)
- `docs/reference-samples/` — Non-rendered reference MDX examples (1 per type: journal, project, research) kept strictly for design and frontmatter reference; never loaded by the app
- `src/components/home/` — Home page sections (`HeroSection`, `PhilosophyBridge`, `DomainsIndex`, `SelectedWorkSection`, `RecentObservationsSection`, `ClosingStatementSection`) and interactive canvas/WebGL plates
- `src/components/shared/` — Shared explorer primitives (`ExplorerToolbar`, `EmptyStatePlaceholder`)
- `src/components/journal/` — Shared journal card & detail reader shell (`JournalNoteCard`, `JournalExplorer`, `ArticleReaderShell`, `TableOfContents`)
- `src/components/mdx/` — Custom MDX blocks (`CodeBlock`, `EquationBlock`, `Callouts` exporting `DefinitionBlock`/`TheoremBlock`/`ProofBlock`/`ExampleBlock`/`IntuitionBlock`/`ImportantNote`/`WarningBlock`, `CodePlayground`, `ImageFigure`, `VideoEmbed`, `MermaidDiagram`, `InteractiveChart`, `ComparisonTable`, `ReferenceList`, `CopyButton`)
- `src/components/scientific/` — Interactive instruments (`QubitExplorer`, `OrbitalTransferExplorer`, `GradientDescentExplorer`, `NeuralSpikeExplorer`)
- `src/lib/content/taxonomy.ts` — 5 domains, 16 journal categories, 10 project categories, and `OPEN_QUESTIONS` (currently empty)
- `src/lib/content/loader.ts` — Centralized Zod-validated content loader & TOC heading extractor
- `src/lib/mdx/rehypeNormalizeKatex.ts` — Aligns `rehype-katex` (`0.16`) markup with KaTeX `0.19` CSS
- `src/stores/` — Zustand client state stores (`useThemeStore`, `useUiStore`, `useExplorerStore`)

## Commands

```bash
npm run dev           # Start local development server
npm run format:check  # Check Prettier formatting
npm run typecheck     # Strict TypeScript check
npm run lint          # ESLint check
npm test              # Run Vitest unit & integration suites
npm run build         # Production build (static + dynamic routes)
npm run start         # Serve production build
```

## Adding Content

Copy a frontmatter template from `docs/reference-samples/` into `src/content/journal/`, `src/content/research/`, or `src/content/projects/` (with `isSample: false` or `isSample` omitted) without modifying application code. See [docs/reference-samples/README.md](./docs/reference-samples/README.md).
