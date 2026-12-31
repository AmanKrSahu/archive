import { create } from 'zustand';
import type { UiState } from '@/types';

export const useUiStore = create<UiState>(set => ({
  searchOpen: false,
  mobileMenuOpen: false,
  setSearchOpen: searchOpen => set({ searchOpen }),
  toggleSearchOpen: () => set(state => ({ searchOpen: !state.searchOpen })),
  setMobileMenuOpen: mobileMenuOpen => set({ mobileMenuOpen }),
  toggleMobileMenu: () => set(state => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  closeMenus: () => set({ searchOpen: false, mobileMenuOpen: false }),
}));
