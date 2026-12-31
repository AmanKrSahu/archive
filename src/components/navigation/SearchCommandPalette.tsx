'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Cpu,
  FlaskConical,
  FolderBookmark,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import type { SearchCommandPaletteProps, SearchDocument } from '@/types';

const TYPE_FILTERS: Array<'All' | SearchDocument['type']> = [
  'All',
  'Journal',
  'Book',
  'Research',
  'Project',
  'Category',
  'Concept',
];

function TypeIcon({ type }: { type: SearchDocument['type'] }) {
  switch (type) {
    case 'Journal':
      return <BookOpen className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
    case 'Book':
      return <BookMarked className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
    case 'Research':
      return <FlaskConical className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
    case 'Project':
      return <FolderBookmark className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
    case 'Category':
      return <Tag className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
    case 'Concept':
      return <Cpu className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
  }
}

export function SearchCommandPalette({ documents, open, onOpenChange }: SearchCommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<'All' | SearchDocument['type']>('All');
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    }

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filteredByType =
      activeType === 'All' ? documents : documents.filter(doc => doc.type === activeType);

    if (!q) return filteredByType.slice(0, 7);

    return filteredByType
      .map(doc => {
        const titleMatch = doc.title.toLowerCase().includes(q) ? 5 : 0;
        const tagMatch = doc.tags.some(t => t.toLowerCase().includes(q)) ? 3 : 0;
        const catMatch = doc.category.toLowerCase().includes(q) ? 2 : 0;
        const bodyMatch =
          doc.subtitle.toLowerCase().includes(q) || doc.excerpt.toLowerCase().includes(q) ? 1 : 0;
        return { doc, score: titleMatch + tagMatch + catMatch + bodyMatch };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map(item => item.doc);
  }, [documents, query, activeType]);

  const activeIdx = Math.min(selectedIdx, Math.max(0, results.length - 1));
  const hasQuery = query.trim().length > 0;

  function navigateTo(href: string) {
    onOpenChange(false);
    setQuery('');
    setSelectedIdx(0);
    router.push(href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(i => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(i => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      navigateTo(results[activeIdx].href);
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search the archive"
      onClick={() => onOpenChange(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-3 pt-4 backdrop-blur-xs sm:px-4 sm:pt-24"
    >
      <div
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search notes, research, projects, concepts…"
            className="h-9 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close search"
            className={buttonClassName({ variant: 'outline', size: 'icon' })}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="no-scrollbar flex shrink-0 items-center gap-5 overflow-x-auto border-b border-border px-4">
          {TYPE_FILTERS.map(type => {
            const active = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setActiveType(type);
                  setSelectedIdx(0);
                }}
                className={`-mb-px border-b-2 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="no-scrollbar min-h-0 flex-1 space-y-1 overflow-y-auto p-2.5 sm:max-h-[54vh]">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              No matches for “{query}”. Try quantum, orbital, backpropagation, or VLA.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => navigateTo(item.href)}
                  className={`group flex w-full flex-col gap-1 border px-4 py-2 text-left transition-colors ${
                    hasQuery ? 'rounded-2xl' : 'rounded-full'
                  } ${
                    active
                      ? 'border-foreground/30 bg-background'
                      : 'border-transparent bg-background hover:border-border'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <TypeIcon type={item.type} />
                      <span
                        className={`truncate text-sm font-medium transition-colors ${
                          active
                            ? 'text-foreground'
                            : 'text-foreground/85 group-hover:text-foreground'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.type}</span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-opacity ${ARROW_MOTION.upRight} ${
                          active ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                  </div>

                  {hasQuery ? (
                    <p className="line-clamp-1 pl-6 text-xs text-muted-foreground">
                      {item.subtitle || item.excerpt}
                    </p>
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        <div className="flex shrink-0 items-center justify-end border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:justify-between">
          <span className="hidden sm:inline">↑↓ Navigate · ↵ Open · Esc Close</span>
          <span className="tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </div>
  );
}
