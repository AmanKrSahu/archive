import { describe, expect, it } from 'vitest';
import {
  DOMAINS,
  JOURNAL_CATEGORIES,
  PROJECT_CATEGORIES,
  getCategoryByName,
  getDomainById,
} from '@/lib/content/taxonomy';

describe('archive taxonomy', () => {
  it('defines the 5 core intellectual domains and 16 journal categories', () => {
    expect(DOMAINS).toHaveLength(5);
    expect(JOURNAL_CATEGORIES).toHaveLength(16);
    expect(PROJECT_CATEGORIES).toHaveLength(10);
  });

  it('resolves domain and category lookups case-insensitively', () => {
    const quantum = getDomainById('quantum-information');
    expect(quantum.index).toBe('02');

    const cat = getCategoryByName('quantum computing');
    expect(cat?.domainId).toBe('quantum-information');
  });
});
