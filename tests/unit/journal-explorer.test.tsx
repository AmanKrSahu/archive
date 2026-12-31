import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { JournalExplorer } from '@/components/journal/JournalExplorer';
import { useJournalExplorerStore } from '@/stores/useExplorerStore';
import type { JournalEntry } from '@/types/content';

const SAMPLE_ENTRIES: Array<Omit<JournalEntry, 'headings'>> = [
  {
    slug: 'linear-algebra-as-geometry',
    title: 'Linear Algebra as Geometry',
    subtitle: 'Visualizing subspaces, determinants, and eigenspaces.',
    author: 'Archive',
    publishedAt: '2026-11-10',
    domain: 'physics-mathematics',
    category: 'Mathematics',
    status: 'published',
    difficulty: 'Intermediate',
    tags: ['Linear Algebra'],
    excerpt: 'Matrices describe linear transformations of space.',
    isSample: true,
    readingTime: '4 min read',
    readingMinutes: 4,
    wordCount: 800,
    content: 'A geometric tour of linear maps.',
  },
];

describe('JournalExplorer', () => {
  beforeEach(() => {
    useJournalExplorerStore.getState().reset();
  });

  it('shows the default placeholder when there are no journal notes', () => {
    render(<JournalExplorer entries={[]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'No journal notes yet' })).toBeVisible();
    expect(
      screen.getByText(
        'Notes, derivations, and small experiments will appear here as I write them.'
      )
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Clear Filters' })).not.toBeInTheDocument();
  });

  it('shows the filtered placeholder with Clear Filters when no notes match', () => {
    render(<JournalExplorer entries={SAMPLE_ENTRIES} />);

    fireEvent.change(screen.getByPlaceholderText('Search notes, topics, tags...'), {
      target: { value: 'nonexistent-query' },
    });

    expect(
      screen.getByRole('heading', { level: 2, name: 'No matching journal notes' })
    ).toBeVisible();
    expect(screen.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
  });
});
