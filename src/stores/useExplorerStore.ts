import { create } from 'zustand';
import type {
  JournalExplorerState,
  JournalSortOption,
  ProjectExplorerState,
  ProjectSortOption,
  ResearchExplorerState,
  ResearchSortOption,
} from '@/types';

export type { JournalSortOption, ProjectSortOption, ResearchSortOption };

export const useJournalExplorerStore = create<JournalExplorerState>(set => ({
  query: '',
  domainFilters: [],
  topicFilters: [],
  statusFilter: 'published',
  yearFilter: 'all',
  sortBy: 'newest',
  setQuery: query => set({ query }),
  setDomainFilters: domainFilters => set({ domainFilters }),
  setTopicFilters: topicFilters => set({ topicFilters }),
  setStatusFilter: statusFilter => set({ statusFilter }),
  setYearFilter: yearFilter => set({ yearFilter }),
  setSortBy: sortBy => set({ sortBy }),
  applyUrlFilters: ({ domain, category, query }) =>
    set({
      query: query ?? '',
      domainFilters: domain && domain !== 'all' ? [domain] : [],
      topicFilters: category && category !== 'all' ? [category] : [],
      statusFilter: 'published',
      yearFilter: 'all',
    }),
  reset: () =>
    set({
      query: '',
      domainFilters: [],
      topicFilters: [],
      statusFilter: 'published',
      yearFilter: 'all',
      sortBy: 'newest',
    }),
}));

export const useProjectExplorerStore = create<ProjectExplorerState>(set => ({
  query: '',
  disciplineFilters: [],
  domainFilters: [],
  techFilters: [],
  statusFilters: [],
  yearFilter: 'all',
  sortBy: 'newest',
  setQuery: query => set({ query }),
  setDisciplineFilters: disciplineFilters => set({ disciplineFilters }),
  setDomainFilters: domainFilters => set({ domainFilters }),
  setTechFilters: techFilters => set({ techFilters }),
  setStatusFilters: statusFilters => set({ statusFilters }),
  setYearFilter: yearFilter => set({ yearFilter }),
  setSortBy: sortBy => set({ sortBy }),
  reset: () =>
    set({
      query: '',
      disciplineFilters: [],
      domainFilters: [],
      techFilters: [],
      statusFilters: [],
      yearFilter: 'all',
      sortBy: 'newest',
    }),
}));

export const useResearchExplorerStore = create<ResearchExplorerState>(set => ({
  query: '',
  domainFilters: [],
  statusFilters: [],
  yearFilter: 'all',
  sortBy: 'newest',
  setQuery: query => set({ query }),
  setDomainFilters: domainFilters => set({ domainFilters }),
  setStatusFilters: statusFilters => set({ statusFilters }),
  setYearFilter: yearFilter => set({ yearFilter }),
  setSortBy: sortBy => set({ sortBy }),
  applyUrlDomain: domain =>
    set({
      domainFilters: domain && domain !== 'all' ? [domain] : [],
      statusFilters: [],
      yearFilter: 'all',
      query: '',
    }),
  reset: () =>
    set({
      query: '',
      domainFilters: [],
      statusFilters: [],
      yearFilter: 'all',
      sortBy: 'newest',
    }),
}));
