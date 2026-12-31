import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ResearchExplorer } from '@/components/research/ResearchExplorer';
import { useResearchExplorerStore } from '@/stores/useExplorerStore';
import type { ResearchEntry } from '@/types/content';

const SAMPLE_ENTRIES: Array<Omit<ResearchEntry, 'headings' | 'content'>> = [
  {
    slug: 'variational-quantum-barren-plateaus',
    title: 'Variational Quantum Circuits Under Barren Plateaus',
    subtitle: 'Investigating gradient variance concentration.',
    domain: 'quantum-information',
    category: 'Quantum Machine Learning',
    status: 'Experimenting',
    classification: 'Personal Research Exploration',
    publishedAt: '2026-12-06',
    researchQuestion:
      'How much expressibility must a parameterized quantum circuit constrain via Lie-algebraic symmetries?',
    motivation: 'Understand trainability.',
    methodologySummary: 'Compare ansätze.',
    tags: ['Barren Plateaus', 'VQA'],
    isSample: true,
    readingTime: '5 min read',
  },
];

describe('ResearchExplorer', () => {
  beforeEach(() => {
    useResearchExplorerStore.getState().reset();
  });

  it('renders minimal two-column research cards with a vertical divider, Core question label, and no tags or sample/classification pills', () => {
    const { container } = render(<ResearchExplorer entries={SAMPLE_ENTRIES} />);

    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
    expect(article?.className).toContain('lg:divide-x');

    // Minimal left column: domain, date, status
    expect(screen.getByText('Quantum & Information')).toBeInTheDocument();
    expect(screen.getByText('Experimenting')).toBeInTheDocument();
    expect(screen.queryByText('Personal Research Exploration')).not.toBeInTheDocument();
    expect(screen.queryByText(/Sample/i)).not.toBeInTheDocument();

    // Right column: Core question label, no #tags, Read notes link
    expect(screen.getByText('Core question')).toBeInTheDocument();
    expect(screen.queryByText('Central research question')).not.toBeInTheDocument();
    expect(screen.queryByText('#Barren Plateaus')).not.toBeInTheDocument();
    expect(screen.queryByText('#VQA')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read notes/i })).toHaveAttribute(
      'href',
      '/research/variational-quantum-barren-plateaus'
    );
  });

  it('shows the default placeholder when there are no research notes', () => {
    render(<ResearchExplorer entries={[]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'No research notes yet' })).toBeVisible();
    expect(
      screen.getByText(
        'Open investigations, reading syntheses, and experiment logs will appear here over time.'
      )
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Clear Filters' })).not.toBeInTheDocument();
  });

  it('shows the filtered placeholder with Clear Filters when no research notes match', () => {
    render(<ResearchExplorer entries={SAMPLE_ENTRIES} />);

    fireEvent.change(screen.getByPlaceholderText('Search research notes, questions, tags...'), {
      target: { value: 'nonexistent-research' },
    });

    expect(
      screen.getByRole('heading', { level: 2, name: 'No matching research notes' })
    ).toBeVisible();
    expect(screen.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
  });
});
