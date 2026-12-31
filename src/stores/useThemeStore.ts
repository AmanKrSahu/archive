import { create } from 'zustand';
import type { Theme, ThemeState } from '@/types';

export type { Theme };

export const THEME_CONFIG = {
  attribute: 'class',
  defaultTheme: 'dark' as Theme,
  storageKey: 'app-theme',
  enableColorScheme: true,
} as const;

export function applyThemeToDocument(next: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  if (THEME_CONFIG.enableColorScheme) {
    root.style.colorScheme = next;
  }
}

function readStoredTheme(): Theme {
  if (typeof window === 'undefined') return THEME_CONFIG.defaultTheme;
  try {
    const stored = window.localStorage.getItem(THEME_CONFIG.storageKey);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage errors and fall back to defaultTheme
  }
  return THEME_CONFIG.defaultTheme;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: THEME_CONFIG.defaultTheme,
  setTheme: next => {
    try {
      window.localStorage.setItem(THEME_CONFIG.storageKey, next);
    } catch {
      // Ignore storage errors
    }
    applyThemeToDocument(next);
    set({ theme: next });
  },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    get().setTheme(next);
  },
  hydrateTheme: () => {
    const stored = readStoredTheme();
    applyThemeToDocument(stored);
    if (get().theme !== stored) {
      set({ theme: stored });
    }
  },
}));
