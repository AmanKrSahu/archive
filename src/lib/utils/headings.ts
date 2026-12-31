import type { TocHeading } from '@/types/content';

/**
 * Generates GitHub/rehype-slug compatible heading anchors cleanly.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}<>$\\]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s/g, '-');
}

/**
 * Extracts H2 and H3 headings from raw MDX/Markdown body, ignoring fenced code blocks.
 */
export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1]!.length as 2 | 3;
    const rawText = match[2]!
      .replace(/\s+#+\s*$/, '')
      .replace(/\$([^$]+)\$/g, '$1')
      .replace(/\\mathbb\{R\}/g, 'ℝ')
      .replace(/\\mathbb\{C\}/g, 'ℂ')
      .replace(/\\mathbb\{Z\}/g, 'ℤ')
      .replace(/\\mathbb\{N\}/g, 'ℕ')
      .replace(/\\dagger/g, '†')
      .replace(/\\otimes/g, '⊗')
      .replace(/\\varphi/g, 'φ')
      .replace(/\\approx/g, '≈')
      .replace(/\\%/g, '%')
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\mathbf\{([^}]*)\}/g, '$1')
      .replace(/[`*_]/g, '')
      .trim();
    const baseSlug = slugifyHeading(rawText);
    if (!baseSlug) continue;

    const seen = counts.get(baseSlug) ?? 0;
    counts.set(baseSlug, seen + 1);
    const id = seen === 0 ? baseSlug : `${baseSlug}-${seen}`;

    headings.push({
      id,
      text: rawText,
      level,
    });
  }

  return headings;
}

export function formatArchiveDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
}
