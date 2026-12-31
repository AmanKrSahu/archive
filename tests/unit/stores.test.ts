import { beforeEach, describe, expect, it } from 'vitest';
import {
  useJournalExplorerStore,
  useProjectExplorerStore,
  useResearchExplorerStore,
} from '@/stores/useExplorerStore';
import { THEME_CONFIG, useThemeStore } from '@/stores/useThemeStore';
import { useUiStore } from '@/stores/useUiStore';

describe('Zustand stores', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useThemeStore.setState({ theme: THEME_CONFIG.defaultTheme });
    useUiStore.getState().closeMenus();
    useJournalExplorerStore.getState().reset();
    useProjectExplorerStore.getState().reset();
    useResearchExplorerStore.getState().reset();
  });

  it('toggles theme and persists to localStorage', () => {
    expect(useThemeStore.getState().theme).toBe('dark');
    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().theme).toBe('light');
    expect(window.localStorage.getItem(THEME_CONFIG.storageKey)).toBe('light');
    expect(document.documentElement).not.toHaveClass('dark');

    useThemeStore.getState().setTheme('dark');
    expect(document.documentElement).toHaveClass('dark');
  });

  it('updates global UI drawer/search state', () => {
    useUiStore.getState().setSearchOpen(true);
    useUiStore.getState().toggleMobileMenu();
    expect(useUiStore.getState().searchOpen).toBe(true);
    expect(useUiStore.getState().mobileMenuOpen).toBe(true);

    useUiStore.getState().closeMenus();
    expect(useUiStore.getState().searchOpen).toBe(false);
    expect(useUiStore.getState().mobileMenuOpen).toBe(false);
  });

  it('applies and resets explorer filter state across sections', () => {
    useJournalExplorerStore.getState().applyUrlFilters({
      domain: 'quantum-information',
      category: 'Quantum Computing',
      query: 'surface',
    });
    expect(useJournalExplorerStore.getState().domainFilters).toEqual(['quantum-information']);
    expect(useJournalExplorerStore.getState().topicFilters).toEqual(['Quantum Computing']);
    expect(useJournalExplorerStore.getState().query).toBe('surface');

    useJournalExplorerStore.getState().reset();
    expect(useJournalExplorerStore.getState().domainFilters).toEqual([]);
    expect(useJournalExplorerStore.getState().topicFilters).toEqual([]);
    expect(useJournalExplorerStore.getState().query).toBe('');

    useProjectExplorerStore.getState().setTechFilters(['TypeScript']);
    expect(useProjectExplorerStore.getState().techFilters).toEqual(['TypeScript']);
    useProjectExplorerStore.getState().reset();
    expect(useProjectExplorerStore.getState().techFilters).toEqual([]);

    useResearchExplorerStore.getState().applyUrlDomain('robotics-autonomous');
    expect(useResearchExplorerStore.getState().domainFilters).toEqual(['robotics-autonomous']);
    useResearchExplorerStore.getState().reset();
    expect(useResearchExplorerStore.getState().domainFilters).toEqual([]);
  });
});
