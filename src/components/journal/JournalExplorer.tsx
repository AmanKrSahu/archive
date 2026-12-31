'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { Button, buttonClassName } from '@/components/ui/button';
import { EmptyStatePlaceholder } from '@/components/shared/EmptyStatePlaceholder';
import {
  CompactSelect,
  ExplorerToolbar,
  FilterMultiSelect,
} from '@/components/shared/ExplorerToolbar';
import { JournalNoteCard } from '@/components/journal/JournalNoteCard';
import { type JournalSortOption, useJournalExplorerStore } from '@/stores/useExplorerStore';
import type { ActiveFilterChip, DomainId, FilterOption, JournalExplorerProps } from '@/types';
import { DOMAINS, JOURNAL_CATEGORIES, getDomainById } from '@/lib/content/taxonomy';

const PAGE_SIZE = 6;

const SORT_OPTIONS: FilterOption[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'updated', label: 'Recently updated' },
  { value: 'alpha', label: 'Alphabetical' },
];

export function JournalExplorer({
  entries,
  initialDomain = 'all',
  initialCategory = 'all',
  initialQuery = '',
}: JournalExplorerProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const {
    query,
    domainFilters,
    topicFilters,
    statusFilter,
    yearFilter,
    sortBy,
    setQuery,
    setDomainFilters,
    setTopicFilters,
    setStatusFilter,
    setYearFilter,
    setSortBy,
    applyUrlFilters,
    reset,
  } = useJournalExplorerStore(
    useShallow(state => ({
      query: state.query,
      domainFilters: state.domainFilters,
      topicFilters: state.topicFilters,
      statusFilter: state.statusFilter,
      yearFilter: state.yearFilter,
      sortBy: state.sortBy,
      setQuery: state.setQuery,
      setDomainFilters: state.setDomainFilters,
      setTopicFilters: state.setTopicFilters,
      setStatusFilter: state.setStatusFilter,
      setYearFilter: state.setYearFilter,
      setSortBy: state.setSortBy,
      applyUrlFilters: state.applyUrlFilters,
      reset: state.reset,
    }))
  );

  useEffect(() => {
    if (
      (initialDomain && initialDomain !== 'all') ||
      (initialCategory && initialCategory !== 'all') ||
      initialQuery
    ) {
      applyUrlFilters({ domain: initialDomain, category: initialCategory, query: initialQuery });
    }
  }, [initialDomain, initialCategory, initialQuery, applyUrlFilters]);

  const availableYears = useMemo<FilterOption[]>(() => {
    const years = Array.from(new Set(entries.map(e => e.publishedAt.slice(0, 4)))).sort((a, b) =>
      b.localeCompare(a)
    );
    return [{ value: 'all', label: 'All years' }, ...years.map(y => ({ value: y, label: y }))];
  }, [entries]);

  const domainOptions = useMemo<FilterOption[]>(
    () =>
      DOMAINS.map(domain => ({
        value: domain.id,
        label: domain.shortTitle,
        count: entries.filter(e => e.domain === domain.id).length,
      })),
    [entries]
  );

  const topicOptions = useMemo<FilterOption[]>(
    () =>
      JOURNAL_CATEGORIES.map(cat => ({
        value: cat.name,
        label: cat.name,
        count: entries.filter(e => e.category.toLowerCase() === cat.name.toLowerCase()).length,
      })),
    [entries]
  );

  const activeFilterCount =
    topicFilters.length +
    domainFilters.length +
    (yearFilter !== 'all' ? 1 : 0) +
    (statusFilter !== 'published' ? 1 : 0);

  const hasAnyFilter = query.trim() !== '' || activeFilterCount > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = entries.filter(entry => {
      if (statusFilter !== 'all' && entry.status !== statusFilter) return false;
      if (domainFilters.length > 0 && !domainFilters.includes(entry.domain)) return false;
      if (
        topicFilters.length > 0 &&
        !topicFilters.some(t => t.toLowerCase() === entry.category.toLowerCase())
      ) {
        return false;
      }
      if (yearFilter !== 'all' && !entry.publishedAt.startsWith(yearFilter)) return false;

      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.excerpt.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.tags.some(t => t.toLowerCase().includes(q)) ||
        entry.content.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      }
      if (sortBy === 'updated') {
        const aTime = new Date(a.updatedAt ?? a.publishedAt).getTime();
        const bTime = new Date(b.updatedAt ?? b.publishedAt).getTime();
        return bTime - aTime;
      }
      if (sortBy === 'alpha') {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [entries, query, domainFilters, topicFilters, statusFilter, yearFilter, sortBy]);

  const visibleEntries = filtered.slice(0, visibleCount);
  const hasMore = visibleEntries.length < filtered.length;

  function resetFilters() {
    reset();
    setVisibleCount(PAGE_SIZE);
  }

  const activeChips: ActiveFilterChip[] = [
    ...topicFilters.map(topic => ({
      id: `topic-${topic}`,
      label: topic,
      onRemove: () => setTopicFilters(topicFilters.filter(t => t !== topic)),
    })),
    ...domainFilters.map(domainId => ({
      id: `domain-${domainId}`,
      label: getDomainById(domainId as DomainId).shortTitle,
      onRemove: () => setDomainFilters(domainFilters.filter(d => d !== domainId)),
    })),
    ...(yearFilter !== 'all'
      ? [{ id: 'year', label: yearFilter, onRemove: () => setYearFilter('all') }]
      : []),
    ...(statusFilter !== 'published'
      ? [
          {
            id: 'status',
            label: `Status: ${statusFilter}`,
            onRemove: () => setStatusFilter('published'),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-8">
      <ExplorerToolbar
        query={query}
        onQueryChange={val => {
          setQuery(val);
          setVisibleCount(PAGE_SIZE);
        }}
        searchPlaceholder="Search notes, topics, tags..."
        filterTitle="Filter journal"
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
        sortOptions={SORT_OPTIONS}
        sortBy={sortBy}
        onSortChange={val => setSortBy(val as JournalSortOption)}
        summaryText={`Showing ${visibleEntries.length} of ${filtered.length} entries`}
        activeChips={activeChips}
        hasAnyFilter={hasAnyFilter}
        filterContent={
          <>
            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Topic</span>
              <FilterMultiSelect
                options={topicOptions}
                value={topicFilters}
                onChange={vals => {
                  setTopicFilters(vals);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="All 16 topics"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Domain</span>
              <FilterMultiSelect
                options={domainOptions}
                value={domainFilters}
                onChange={vals => {
                  setDomainFilters(vals);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="All domains"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Year</span>
              <CompactSelect
                size="sm"
                ariaLabel="Filter by publication year"
                options={availableYears}
                value={yearFilter}
                onChange={val => {
                  setYearFilter(val);
                  setVisibleCount(PAGE_SIZE);
                }}
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Status</span>
              <div className="flex flex-wrap gap-1.5">
                {(['published', 'draft', 'archived', 'all'] as const).map(status => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setStatusFilter(status);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium transition-colors ${
                        active
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-rule bg-background text-muted-ink hover:border-(--border-strong) hover:text-foreground'
                      }`}
                    >
                      {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        }
      />

      {visibleEntries.length === 0 ? (
        <EmptyStatePlaceholder
          icon={BookOpen}
          title={entries.length === 0 ? 'No journal notes yet' : 'No matching journal notes'}
          description={
            entries.length === 0
              ? 'Notes, derivations, and small experiments will appear here as I write them.'
              : 'Try adjusting your search query or clearing active filters.'
          }
          action={
            entries.length > 0 ? (
              <Button variant="outline" onClick={resetFilters}>
                Clear Filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleEntries.map(entry => (
            <JournalNoteCard key={entry.slug} entry={entry} />
          ))}
        </div>
      )}

      {hasMore ? (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
            className={buttonClassName({ variant: 'outline' })}
          >
            Load More
          </button>
        </div>
      ) : null}
    </div>
  );
}
