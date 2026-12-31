import { describe, expect, it } from 'vitest';
import {
  getAdjacentJournalEntries,
  getAdjacentProjectEntries,
  getAdjacentResearchEntries,
  getAllJournalEntries,
  getAllProjects,
  getAllResearchEntries,
  getJournalEntryBySlug,
  getProjectBySlug,
  getResearchEntryBySlug,
} from '@/lib/content/loader';

describe('MDX content loader', () => {
  it('loads real journal and project entries cleanly while returning an empty array for research', () => {
    const journal = getAllJournalEntries({ includeDrafts: false, includeArchived: false });
    expect(journal.length).toBeGreaterThanOrEqual(6);
    expect(journal.some(entry => entry.slug === 'qubits-bloch-sphere-and-single-qubit-gates')).toBe(
      true
    );
    expect(getAllResearchEntries()).toEqual([]);

    const projects = getAllProjects();
    expect(projects.map(p => p.slug)).toEqual(['authkit']);
    expect(getProjectBySlug('authkit')?.code).toBe('PRJ-01');
  });

  it('never loads non-rendered reference examples from docs/reference-samples', () => {
    expect(getJournalEntryBySlug('backpropagation-first-principles')).toBeUndefined();
    expect(getProjectBySlug('aether-sim-quantum')).toBeUndefined();
    expect(getResearchEntryBySlug('variational-quantum-barren-plateaus')).toBeUndefined();
  });

  it('returns undefined lookups and adjacency for missing slugs', () => {
    expect(getAdjacentJournalEntries('missing')).toEqual({
      previous: undefined,
      next: undefined,
    });
    expect(getAdjacentProjectEntries('missing')).toEqual({
      previous: undefined,
      next: undefined,
    });
    expect(getAdjacentResearchEntries('missing')).toEqual({
      previous: undefined,
      next: undefined,
    });
  });
});
