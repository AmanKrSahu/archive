'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Search, SplinePointer, X } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { AnimatedThemeToggler } from '@/components/navigation/AnimatedThemeToggler';
import { SearchCommandPalette } from '@/components/navigation/SearchCommandPalette';
import { NAV_LINKS } from '@/constants';
import { useUiStore } from '@/stores/useUiStore';
import type { NavbarProps } from '@/types';

export function Navbar({ searchDocuments }: NavbarProps) {
  const pathname = usePathname();
  const { searchOpen, setSearchOpen, mobileMenuOpen, setMobileMenuOpen, toggleMobileMenu } =
    useUiStore(
      useShallow(state => ({
        searchOpen: state.searchOpen,
        setSearchOpen: state.setSearchOpen,
        mobileMenuOpen: state.mobileMenuOpen,
        setMobileMenuOpen: state.setMobileMenuOpen,
        toggleMobileMenu: state.toggleMobileMenu,
      }))
    );

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const activeHref = NAV_LINKS.filter(
    link => pathname === link.href || Boolean(pathname?.startsWith(`${link.href}/`))
  ).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <>
      <header
        key="site-header"
        className="sticky top-0 z-40 w-full bg-background/85 backdrop-blur-md"
      >
        <div className="mx-auto max-w-350 px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Primary navigation"
            className="flex h-16 items-center justify-between gap-4"
          >
            {/* Left: Logo & Primary Nav Links */}
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="inline-flex h-9 items-center gap-2 font-serif text-[1.375rem] font-normal italic leading-none text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <SplinePointer className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="-translate-y-px leading-none">Archive</span>
              </Link>

              <div className="hidden items-center gap-6 md:flex">
                {NAV_LINKS.map(link => {
                  const active = link.href === activeHref;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`inline-flex h-9 items-center text-sm leading-none transition-colors ${
                        active
                          ? 'font-medium text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: Search Bar, Theme Toggle & Mobile Menu Trigger */}
            <div className="flex items-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open global archive search (Cmd/Ctrl + K)"
                className={buttonClassName({
                  variant: 'outline',
                  className:
                    'w-9 px-0 text-muted-foreground hover:text-foreground sm:w-52 sm:justify-between sm:px-3.5',
                })}
              >
                <span className="inline-flex items-center gap-2 leading-none">
                  <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden leading-none sm:inline">Search...</span>
                </span>
                <kbd className="hidden rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[10px] leading-none text-muted-foreground sm:inline-flex sm:items-center">
                  ⌘K
                </kbd>
              </button>

              <AnimatedThemeToggler
                className={buttonClassName({ variant: 'outline', size: 'icon' })}
              />

              <button
                type="button"
                onClick={toggleMobileMenu}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className={buttonClassName({
                  variant: 'outline',
                  size: 'icon',
                  className: 'md:hidden',
                })}
              >
                {mobileMenuOpen ? (
                  <X key="close-icon" className="h-4 w-4" />
                ) : (
                  <Menu key="menu-icon" className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Navigation Overlay (does not shift page flow) */}
        {mobileMenuOpen ? (
          <div key="mobile-drawer" className="md:hidden">
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 cursor-default bg-black/40 backdrop-blur-xs"
            />
            <div className="fixed inset-x-0 top-16 z-40 border-y border-border bg-background px-4 py-4 shadow-xl sm:px-6">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border">
                {NAV_LINKS.map(link => {
                  const active = link.href === activeHref;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex min-h-12 items-center justify-between py-2.5 text-[15px] transition-colors ${
                        active
                          ? 'font-semibold text-foreground'
                          : 'font-medium text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className={`h-4 w-4 opacity-70 ${ARROW_MOTION.upRight}`} />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        ) : null}
      </header>

      <SearchCommandPalette
        key="search-palette"
        documents={searchDocuments}
        open={searchOpen}
        onOpenChange={setSearchOpen}
      />
    </>
  );
}
