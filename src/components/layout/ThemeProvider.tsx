'use client';

import { useEffect, type ReactNode } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { THEME_CONFIG, type Theme, useThemeStore } from '@/stores/useThemeStore';

export { THEME_CONFIG, type Theme };

/**
 * Hydrates persisted client theme state and syncs cross-tab theme updates.
 */
export function ThemeProvider({ children }: { children?: ReactNode }) {
  const hydrateTheme = useThemeStore(state => state.hydrateTheme);

  useEffect(() => {
    hydrateTheme();

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_CONFIG.storageKey) {
        hydrateTheme();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [hydrateTheme]);

  return children ? <>{children}</> : null;
}

export function useTheme() {
  return useThemeStore(
    useShallow(state => ({
      theme: state.theme,
      setTheme: state.setTheme,
      toggleTheme: state.toggleTheme,
    }))
  );
}
