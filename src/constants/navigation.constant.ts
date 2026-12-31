import type { NavLinkItem } from '@/types';

export const NAV_LINKS: readonly NavLinkItem[] = [
  { href: '/about', label: 'About' },
  { href: '/journal', label: 'Journal' },
  { href: '/journal/books', label: 'Books' },
  { href: '/projects', label: 'Projects' },
  { href: '/research', label: 'Research' },
] as const;
