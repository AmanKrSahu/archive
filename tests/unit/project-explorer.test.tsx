import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { useProjectExplorerStore } from '@/stores/useExplorerStore';
import type { ProjectEntry } from '@/types/content';

const SAMPLE_PROJECTS: Array<Omit<ProjectEntry, 'headings' | 'content'>> = [
  {
    slug: 'aether-sim-quantum',
    title: 'AETHER-SIM',
    subtitle: 'Statevector & Noise-Channel Variational Quantum Circuit Simulator',
    code: 'PRJ-01',
    year: '2026',
    domain: 'quantum-information',
    category: 'Quantum Computing',
    status: 'Reference Implementation',
    isSample: true,
    schematicId: 'quantum-sim',
    problemStatement:
      'Exploring how circuit depth, gate decompositions, and depolarizing noise erode quantum interference.',
    technicalApproach:
      'Tensor-contraction statevector kernel paired with Kraus operator noise channels.',
    resultsSummary: 'Simulated up to 14-qubit variational circuits.',
    technologies: ['Python', 'NumPy', 'TypeScript'],
    githubUrl: 'https://github.com/example/aether-sim',
    tags: ['Quantum Simulation'],
    featured: true,
    readingTime: '3 min read',
  },
];

describe('ProjectExplorer', () => {
  beforeEach(() => {
    useProjectExplorerStore.getState().reset();
  });

  it('renders minimal left metadata, structured right spec rows, and icon-only action buttons', () => {
    render(<ProjectExplorer projects={SAMPLE_PROJECTS} />);

    // Left column: only code, year, title, and subtitle
    expect(screen.getByText('PRJ-01')).toBeInTheDocument();
    expect(screen.getByText('2026')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'AETHER-SIM' })).toBeInTheDocument();
    expect(
      screen.getByText('Statevector & Noise-Channel Variational Quantum Circuit Simulator')
    ).toBeInTheDocument();
    expect(screen.queryByText(/Reference Implementation/i)).not.toBeInTheDocument();
    expect(screen.queryByText('Sample Project')).not.toBeInTheDocument();
    expect(screen.queryByText('3 min read')).not.toBeInTheDocument();

    // Right column: spec rows and inline technologies
    expect(screen.getByText('What sparked it')).toBeInTheDocument();
    expect(screen.getByText('How I approached it')).toBeInTheDocument();
    expect(screen.getByText('Technologies')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Python' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'NumPy' })).toBeInTheDocument();

    // Icon-only actions with accessible labels
    const sourceLink = screen.getByRole('link', { name: 'Source code for AETHER-SIM' });
    expect(sourceLink).toHaveAttribute('href', 'https://github.com/example/aether-sim');
    expect(sourceLink).toHaveTextContent('');

    const notesLink = screen.getByRole('link', { name: 'Read notes for AETHER-SIM' });
    expect(notesLink).toHaveAttribute('href', '/projects/aether-sim-quantum');
    expect(notesLink).toHaveTextContent('');
  });

  it('shows the default placeholder when there are no projects', () => {
    render(<ProjectExplorer projects={[]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'No projects yet' })).toBeVisible();
    expect(
      screen.getByText(
        'Builds, simulations, and engineering write-ups will appear here as I share them.'
      )
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Clear Filters' })).not.toBeInTheDocument();
  });

  it('shows the filtered placeholder with Clear Filters when no projects match', () => {
    render(<ProjectExplorer projects={SAMPLE_PROJECTS} />);

    fireEvent.change(screen.getByPlaceholderText('Search projects, stack, approaches...'), {
      target: { value: 'nonexistent-project' },
    });

    expect(screen.getByRole('heading', { level: 2, name: 'No matching projects' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Clear Filters' })).toBeVisible();
  });
});
