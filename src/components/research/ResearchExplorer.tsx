'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { ARROW_MOTION, Button } from '@/components/ui/button';
import { EmptyStatePlaceholder } from '@/components/shared/EmptyStatePlaceholder';
import {
  CompactSelect,
  ExplorerToolbar,
  FilterMultiSelect,
} from '@/components/shared/ExplorerToolbar';
import { type ResearchSortOption, useResearchExplorerStore } from '@/stores/useExplorerStore';
import type {
  ActiveFilterChip,
  DomainId,
  FilterOption,
  ResearchExplorerProps,
  ResearchStatus,
} from '@/types';
import { DOMAINS, getDomainById } from '@/lib/content/taxonomy';
import { formatArchiveDate } from '@/lib/utils/headings';

const SORT_OPTIONS: FilterOption[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'updated', label: 'Recently updated' },
  { value: 'alpha', label: 'Alphabetical' },
];

const RESEARCH_STATUSES: ResearchStatus[] = [
  'Exploring',
  'Literature Review',
  'In Progress',
  'Experimenting',
  'Completed',
  'Published',
];

export function ResearchExplorer({ entries, initialDomain = 'all' }: ResearchExplorerProps) {
  const {
    query,
    domainFilters,
    statusFilters,
    yearFilter,
    sortBy,
    setQuery,
    setDomainFilters,
    setStatusFilters,
    setYearFilter,
    setSortBy,
    applyUrlDomain,
    reset: resetFilters,
  } = useResearchExplorerStore(
    useShallow(state => ({
      query: state.query,
      domainFilters: state.domainFilters,
      statusFilters: state.statusFilters,
      yearFilter: state.yearFilter,
      sortBy: state.sortBy,
      setQuery: state.setQuery,
      setDomainFilters: state.setDomainFilters,
      setStatusFilters: state.setStatusFilters,
      setYearFilter: state.setYearFilter,
      setSortBy: state.setSortBy,
      applyUrlDomain: state.applyUrlDomain,
      reset: state.reset,
    }))
  );

  useEffect(() => {
    if (initialDomain && initialDomain !== 'all') {
      applyUrlDomain(initialDomain);
    }
  }, [initialDomain, applyUrlDomain]);

  const domainOptions = useMemo<FilterOption[]>(
    () =>
      DOMAINS.map(domain => ({
        value: domain.id,
        label: domain.shortTitle,
        count: entries.filter(e => e.domain === domain.id).length,
      })),
    [entries]
  );

  const statusOptions = useMemo<FilterOption[]>(
    () =>
      RESEARCH_STATUSES.map(status => ({
        value: status,
        label: status,
        count: entries.filter(e => e.status === status).length,
      })),
    [entries]
  );

  const availableYears = useMemo<FilterOption[]>(() => {
    const years = Array.from(new Set(entries.map(e => e.publishedAt.slice(0, 4)))).sort((a, b) =>
      b.localeCompare(a)
    );
    return [{ value: 'all', label: 'All years' }, ...years.map(y => ({ value: y, label: y }))];
  }, [entries]);

  const activeFilterCount =
    domainFilters.length + statusFilters.length + (yearFilter !== 'all' ? 1 : 0);

  const hasAnyFilter = query.trim() !== '' || activeFilterCount > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = entries.filter(item => {
      if (domainFilters.length > 0 && !domainFilters.includes(item.domain)) return false;
      if (statusFilters.length > 0 && !statusFilters.includes(item.status)) return false;
      if (yearFilter !== 'all' && !item.publishedAt.startsWith(yearFilter)) return false;

      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.researchQuestion.toLowerCase().includes(q) ||
        item.tags.some(t => t.toLowerCase().includes(q))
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
  }, [entries, query, domainFilters, statusFilters, yearFilter, sortBy]);

  const activeChips: ActiveFilterChip[] = [
    ...domainFilters.map(domainId => ({
      id: `domain-${domainId}`,
      label: getDomainById(domainId as DomainId).shortTitle,
      onRemove: () => setDomainFilters(domainFilters.filter(d => d !== domainId)),
    })),
    ...statusFilters.map(status => ({
      id: `status-${status}`,
      label: status,
      onRemove: () => setStatusFilters(statusFilters.filter(s => s !== status)),
    })),
    ...(yearFilter !== 'all'
      ? [{ id: 'year', label: yearFilter, onRemove: () => setYearFilter('all') }]
      : []),
  ];

  return (
    <div className="space-y-8">
      <ExplorerToolbar
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search research notes, questions, tags..."
        filterTitle="Filter research"
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
        sortOptions={SORT_OPTIONS}
        sortBy={sortBy}
        onSortChange={val => setSortBy(val as ResearchSortOption)}
        summaryText={`Showing ${filtered.length} of ${entries.length} entries`}
        activeChips={activeChips}
        hasAnyFilter={hasAnyFilter}
        filterContent={
          <>
            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Domain</span>
              <FilterMultiSelect
                options={domainOptions}
                value={domainFilters}
                onChange={setDomainFilters}
                placeholder="All domains"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Status</span>
              <FilterMultiSelect
                options={statusOptions}
                value={statusFilters}
                onChange={setStatusFilters}
                placeholder="All statuses"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Year</span>
              <CompactSelect
                size="sm"
                ariaLabel="Filter by publication year"
                options={availableYears}
                value={yearFilter}
                onChange={setYearFilter}
              />
            </div>
          </>
        }
      />

      {filtered.length === 0 ? (
        <EmptyStatePlaceholder
          icon={FlaskConical}
          title={entries.length === 0 ? 'No research notes yet' : 'No matching research notes'}
          description={
            entries.length === 0
              ? 'Open investigations, reading syntheses, and experiment logs will appear here over time.'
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
        <div className="divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-background">
          {filtered.map(item => {
            const domain = getDomainById(item.domain);
            return (
              <article
                key={item.slug}
                className="grid grid-cols-1 divide-y divide-rule bg-background lg:grid-cols-12 lg:divide-x lg:divide-y-0"
              >
                <div className="flex flex-col justify-between gap-5 bg-background p-5 sm:p-6 lg:col-span-4 lg:p-8">
                  <div>
                    <div className="text-sm font-medium text-foreground">{domain.title}</div>
                    <div className="mt-1.5 font-mono text-xs text-subtle tabular-nums">
                      {formatArchiveDate(item.publishedAt)}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-rule bg-background px-3 py-1 text-xs text-muted-ink">
                    <FlaskConical className="h-3.5 w-3.5 shrink-0 text-subtle" />
                    <span>{item.status}</span>
                  </div>
                </div>

                <div className="bg-background p-5 sm:p-6 lg:col-span-8 lg:p-8">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    <Link href={`/research/${item.slug}`} className="hover:opacity-80">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-[13px] text-muted-ink">{item.subtitle}</p>

                  <div className="mt-5 border-l-2 border-foreground pl-4">
                    <div className="text-xs font-medium text-subtle">Core question</div>
                    <p className="mt-1 text-justify font-serif text-[15px] italic text-foreground">
                      {item.researchQuestion}
                    </p>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <Link
                      href={`/research/${item.slug}`}
                      className="group inline-flex items-center gap-1.5 text-xs font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <span>Read notes</span>
                      <ArrowUpRight className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
