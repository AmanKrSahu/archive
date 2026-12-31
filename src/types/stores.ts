import type { ContentStatus } from './content';

export type JournalSortOption = 'newest' | 'oldest' | 'updated' | 'alpha';
export type ProjectSortOption = 'newest' | 'oldest' | 'alpha' | 'code';
export type ResearchSortOption = 'newest' | 'oldest' | 'updated' | 'alpha';
export type Theme = 'light' | 'dark';

export interface JournalExplorerState {
  query: string;
  domainFilters: string[];
  topicFilters: string[];
  statusFilter: ContentStatus | 'all';
  yearFilter: string;
  sortBy: JournalSortOption;
  setQuery: (query: string) => void;
  setDomainFilters: (domainFilters: string[]) => void;
  setTopicFilters: (topicFilters: string[]) => void;
  setStatusFilter: (statusFilter: ContentStatus | 'all') => void;
  setYearFilter: (yearFilter: string) => void;
  setSortBy: (sortBy: JournalSortOption) => void;
  applyUrlFilters: (params: { domain?: string; category?: string; query?: string }) => void;
  reset: () => void;
}

export interface ProjectExplorerState {
  query: string;
  disciplineFilters: string[];
  domainFilters: string[];
  techFilters: string[];
  statusFilters: string[];
  yearFilter: string;
  sortBy: ProjectSortOption;
  setQuery: (query: string) => void;
  setDisciplineFilters: (disciplineFilters: string[]) => void;
  setDomainFilters: (domainFilters: string[]) => void;
  setTechFilters: (techFilters: string[]) => void;
  setStatusFilters: (statusFilters: string[]) => void;
  setYearFilter: (yearFilter: string) => void;
  setSortBy: (sortBy: ProjectSortOption) => void;
  reset: () => void;
}

export interface ResearchExplorerState {
  query: string;
  domainFilters: string[];
  statusFilters: string[];
  yearFilter: string;
  sortBy: ResearchSortOption;
  setQuery: (query: string) => void;
  setDomainFilters: (domainFilters: string[]) => void;
  setStatusFilters: (statusFilters: string[]) => void;
  setYearFilter: (yearFilter: string) => void;
  setSortBy: (sortBy: ResearchSortOption) => void;
  applyUrlDomain: (domain?: string) => void;
  reset: () => void;
}

export interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  hydrateTheme: () => void;
}

export interface UiState {
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toggleSearchOpen: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  closeMenus: () => void;
}
