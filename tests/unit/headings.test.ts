import { describe, expect, it } from 'vitest';
import { extractHeadings, formatArchiveDate, slugifyHeading } from '@/lib/utils/headings';

describe('headings utilities', () => {
  it('slugifies markdown headings consistently', () => {
    expect(slugifyHeading('1. The Computation Graph')).toBe('1-the-computation-graph');
    expect(slugifyHeading('Comparative Δv Across Regimes')).toBe('comparative-v-across-regimes');
    // Match rehype-slug / github-slugger double hyphens when punctuation sits between spaces
    expect(slugifyHeading('Product & Security Problem Framing')).toBe(
      'product--security-problem-framing'
    );
    expect(slugifyHeading('Hybrid Stateless + Stateful Session Model')).toBe(
      'hybrid-stateless--stateful-session-model'
    );
  });

  it('extracts H2 and H3 headings while skipping fenced code blocks and handling duplicates', () => {
    const mdx = `
## 1. Overview
Some intro text.

\`\`\`python
## Not a heading inside code
def f(): pass
\`\`\`

### 1.1 Sub-section
## 1. Overview
## 2. Comparative $\\Delta v$
`;
    const headings = extractHeadings(mdx);
    expect(headings).toEqual([
      { id: '1-overview', text: '1. Overview', level: 2 },
      { id: '11-sub-section', text: '1.1 Sub-section', level: 3 },
      { id: '1-overview-1', text: '1. Overview', level: 2 },
      { id: '2-comparative-delta-v', text: '2. Comparative \\Delta v', level: 2 },
    ]);
  });

  it('formats valid ISO dates and falls back gracefully on invalid dates', () => {
    expect(formatArchiveDate('2026-12-08')).toContain('2026');
    expect(formatArchiveDate('not-a-date')).toBe('not-a-date');
  });
});
