# Reference MDX Examples

These files are kept strictly for **design, frontmatter, and layout reference** and are never loaded, indexed, built, or rendered by the application (the loader only reads `src/content/`).

- `journal/backpropagation-first-principles.mdx` — Journal note example
- `projects/aether-sim-quantum.mdx` — Project case study example
- `research/variational-quantum-barren-plateaus.mdx` — Research note example

When adding real content, copy the relevant frontmatter structure into `src/content/journal/`, `src/content/projects/`, or `src/content/research/` with `isSample: false` (or omit `isSample`).
