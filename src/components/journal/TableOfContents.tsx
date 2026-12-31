'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, List } from 'lucide-react';
import type { TableOfContentsProps } from '@/types';

export function TableOfContents({ headings, variant = 'both' }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const activationOffset = 128;
    let rafId: number | null = null;

    const syncActiveHeading = () => {
      rafId = null;

      const elements = headings
        .map(h => ({ id: h.id, el: document.getElementById(h.id) }))
        .filter((item): item is { id: string; el: HTMLElement } => Boolean(item.el));

      if (elements.length === 0) return;

      const nearBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

      if (nearBottom) {
        setActiveId(elements[elements.length - 1]!.id);
        return;
      }

      let currentId = elements[0]!.id;
      for (const item of elements) {
        if (item.el.getBoundingClientRect().top <= activationOffset) {
          currentId = item.id;
        } else {
          break;
        }
      }
      setActiveId(currentId);
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncActiveHeading);
    };

    syncActiveHeading();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  const showMobile = variant === 'mobile' || variant === 'both';
  const showDesktop = variant === 'desktop' || variant === 'both';

  return (
    <>
      {/* Mobile Collapsible TOC */}
      {showMobile ? (
        <div className="mb-8 overflow-hidden rounded-xl border border-rule bg-background lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(o => !o)}
            aria-expanded={mobileOpen}
            className="flex w-full items-center justify-between px-4 py-3 text-xs font-medium text-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <List className="h-3.5 w-3.5 text-muted-ink" />
              <span>On this page ({headings.length})</span>
            </span>
            {mobileOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {mobileOpen ? (
            <nav aria-label="Article table of contents" className="border-t border-rule px-4 py-3">
              <ul className="space-y-2 text-sm">
                {headings.map(h => (
                  <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                    <a
                      href={`#${h.id}`}
                      onClick={() => {
                        setActiveId(h.id);
                        setMobileOpen(false);
                      }}
                      className={`block py-0.5 ${
                        activeId === h.id ? 'font-medium text-foreground' : 'text-muted-ink'
                      }`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      ) : null}

      {/* Desktop Sticky TOC */}
      {showDesktop ? (
        <nav aria-label="Article table of contents" className="hidden lg:block">
          <div className="text-xs font-medium text-subtle">On this page</div>
          <ul className="mt-3 space-y-1.5 border-l border-rule">
            {headings.map(h => {
              const active = activeId === h.id;
              return (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    onClick={() => setActiveId(h.id)}
                    className={`-ml-px block border-l-2 py-1 text-[13px] leading-snug transition-colors ${
                      h.level === 3 ? 'pl-6' : 'pl-3.5'
                    } ${
                      active
                        ? 'border-foreground font-medium text-foreground'
                        : 'border-transparent text-muted-ink hover:text-foreground'
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </>
  );
}
