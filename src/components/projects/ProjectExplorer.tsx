'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, FolderBookmark, GitBranch } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { ARROW_MOTION, Button, buttonClassName } from '@/components/ui/button';
import { EmptyStatePlaceholder } from '@/components/shared/EmptyStatePlaceholder';
import {
  CompactSelect,
  ExplorerToolbar,
  FilterMultiSelect,
} from '@/components/shared/ExplorerToolbar';
import { type ProjectSortOption, useProjectExplorerStore } from '@/stores/useExplorerStore';
import type {
  ActiveFilterChip,
  DomainId,
  FilterOption,
  ProjectExplorerProps,
  ProjectFrontmatter,
} from '@/types';
import { DOMAINS, PROJECT_CATEGORIES, getDomainById } from '@/lib/content/taxonomy';

const SORT_OPTIONS: FilterOption[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'alpha', label: 'Alphabetical' },
  { value: 'code', label: 'Code order' },
];

const PROJECT_STATUSES: Array<ProjectFrontmatter['status']> = [
  'Active',
  'Prototype',
  'Reference Implementation',
  'Archived',
];

export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const {
    query,
    disciplineFilters,
    domainFilters,
    techFilters,
    statusFilters,
    yearFilter,
    sortBy,
    setQuery,
    setDisciplineFilters,
    setDomainFilters,
    setTechFilters,
    setStatusFilters,
    setYearFilter,
    setSortBy,
    reset: resetFilters,
  } = useProjectExplorerStore(
    useShallow(state => ({
      query: state.query,
      disciplineFilters: state.disciplineFilters,
      domainFilters: state.domainFilters,
      techFilters: state.techFilters,
      statusFilters: state.statusFilters,
      yearFilter: state.yearFilter,
      sortBy: state.sortBy,
      setQuery: state.setQuery,
      setDisciplineFilters: state.setDisciplineFilters,
      setDomainFilters: state.setDomainFilters,
      setTechFilters: state.setTechFilters,
      setStatusFilters: state.setStatusFilters,
      setYearFilter: state.setYearFilter,
      setSortBy: state.setSortBy,
      reset: state.reset,
    }))
  );

  const disciplineOptions = useMemo<FilterOption[]>(
    () =>
      PROJECT_CATEGORIES.map(category => ({
        value: category,
        label: category,
        count: projects.filter(p => p.category === category).length,
      })),
    [projects]
  );

  const domainOptions = useMemo<FilterOption[]>(
    () =>
      DOMAINS.map(domain => ({
        value: domain.id,
        label: domain.shortTitle,
        count: projects.filter(p => p.domain === domain.id).length,
      })),
    [projects]
  );

  const techOptions = useMemo<FilterOption[]>(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.technologies) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([tech, count]) => ({ value: tech, label: tech, count }));
  }, [projects]);

  const statusOptions = useMemo<FilterOption[]>(
    () =>
      PROJECT_STATUSES.map(status => ({
        value: status,
        label: status,
        count: projects.filter(p => p.status === status).length,
      })),
    [projects]
  );

  const availableYears = useMemo<FilterOption[]>(() => {
    const years = Array.from(new Set(projects.map(p => p.year))).sort((a, b) => b.localeCompare(a));
    return [{ value: 'all', label: 'All years' }, ...years.map(y => ({ value: y, label: y }))];
  }, [projects]);

  const activeFilterCount =
    disciplineFilters.length +
    domainFilters.length +
    techFilters.length +
    statusFilters.length +
    (yearFilter !== 'all' ? 1 : 0);

  const hasAnyFilter = query.trim() !== '' || activeFilterCount > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = projects.filter(project => {
      if (disciplineFilters.length > 0 && !disciplineFilters.includes(project.category)) {
        return false;
      }
      if (domainFilters.length > 0 && !domainFilters.includes(project.domain)) {
        return false;
      }
      if (
        techFilters.length > 0 &&
        !techFilters.some(tech => project.technologies.includes(tech))
      ) {
        return false;
      }
      if (statusFilters.length > 0 && !statusFilters.includes(project.status)) {
        return false;
      }
      if (yearFilter !== 'all' && project.year !== yearFilter) {
        return false;
      }

      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.code.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.problemStatement.toLowerCase().includes(q) ||
        project.technicalApproach.toLowerCase().includes(q) ||
        project.technologies.some(t => t.toLowerCase().includes(q)) ||
        project.tags.some(t => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') return a.year.localeCompare(b.year);
      if (sortBy === 'alpha') return a.title.localeCompare(b.title);
      if (sortBy === 'code') return a.code.localeCompare(b.code);
      return b.year.localeCompare(a.year);
    });
  }, [
    projects,
    query,
    disciplineFilters,
    domainFilters,
    techFilters,
    statusFilters,
    yearFilter,
    sortBy,
  ]);

  const activeChips: ActiveFilterChip[] = [
    ...disciplineFilters.map(cat => ({
      id: `discipline-${cat}`,
      label: cat,
      onRemove: () => setDisciplineFilters(disciplineFilters.filter(c => c !== cat)),
    })),
    ...domainFilters.map(domainId => ({
      id: `domain-${domainId}`,
      label: getDomainById(domainId as DomainId).shortTitle,
      onRemove: () => setDomainFilters(domainFilters.filter(d => d !== domainId)),
    })),
    ...techFilters.map(tech => ({
      id: `tech-${tech}`,
      label: tech,
      onRemove: () => setTechFilters(techFilters.filter(t => t !== tech)),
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
        searchPlaceholder="Search projects, stack, approaches..."
        filterTitle="Filter projects"
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
        sortOptions={SORT_OPTIONS}
        sortBy={sortBy}
        onSortChange={val => setSortBy(val as ProjectSortOption)}
        summaryText={`Showing ${filtered.length} of ${projects.length} projects`}
        activeChips={activeChips}
        hasAnyFilter={hasAnyFilter}
        filterContent={
          <>
            <div className="space-y-1.5">
              <span className="block text-[11px] font-medium text-subtle">Discipline</span>
              <FilterMultiSelect
                options={disciplineOptions}
                value={disciplineFilters}
                onChange={setDisciplineFilters}
                placeholder="All disciplines"
              />
            </div>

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
              <span className="block text-[11px] font-medium text-subtle">Technology</span>
              <FilterMultiSelect
                options={techOptions}
                value={techFilters}
                onChange={setTechFilters}
                placeholder="All technologies"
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
                ariaLabel="Filter by year"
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
          icon={FolderBookmark}
          title={projects.length === 0 ? 'No projects yet' : 'No matching projects'}
          description={
            projects.length === 0
              ? 'Builds, simulations, and engineering write-ups will appear here as I share them.'
              : 'Try adjusting your search query or clearing active filters.'
          }
          action={
            projects.length > 0 ? (
              <Button variant="outline" onClick={resetFilters}>
                Clear Filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="space-y-6">
          {filtered.map(project => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-xl border border-rule bg-background transition-colors hover:border-(--border-strong)"
            >
              <div className="grid grid-cols-1 divide-y divide-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                <div className="flex flex-col justify-start bg-background bg-dots p-5 sm:p-6 lg:col-span-4 lg:p-8">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-foreground">{project.code}</span>
                    <span className="text-subtle tabular-nums">{project.year}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    <Link href={`/projects/${project.slug}`} className="hover:opacity-80">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-ink">
                    {project.subtitle}
                  </p>
                </div>

                <dl className="divide-y divide-rule bg-background p-5 sm:p-6 lg:col-span-8 lg:p-8">
                  <div className="grid grid-cols-1 gap-2 pb-5 sm:grid-cols-[148px_1fr] sm:items-baseline sm:gap-6">
                    <dt className="text-xs font-medium text-subtle">What sparked it</dt>
                    <dd className="text-justify text-[13.5px] leading-relaxed text-ink">
                      {project.problemStatement}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[148px_1fr] sm:items-baseline sm:gap-6">
                    <dt className="text-xs font-medium text-subtle">How I approached it</dt>
                    <dd className="text-justify text-[13.5px] leading-relaxed text-ink">
                      {project.technicalApproach}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-5 sm:grid-cols-[148px_1fr] sm:items-center sm:gap-6">
                    <dt className="text-xs font-medium text-subtle">Technologies</dt>
                    <dd className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-y-1 font-mono text-xs text-muted-ink">
                        {project.technologies.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center">
                            {idx > 0 ? (
                              <span aria-hidden="true" className="mx-2 text-subtle/60">
                                ·
                              </span>
                            ) : null}
                            <button
                              type="button"
                              onClick={() =>
                                setTechFilters(
                                  techFilters.includes(tech) ? techFilters : [...techFilters, tech]
                                )
                              }
                              className="cursor-pointer underline-offset-4 transition-colors hover:text-foreground hover:underline"
                            >
                              {tech}
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Source code for ${project.title}`}
                            title="Source"
                            className={buttonClassName({ variant: 'outline', size: 'icon' })}
                          >
                            <GitBranch className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}
                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${project.title}`}
                            title="Demo"
                            className={buttonClassName({ variant: 'outline', size: 'icon' })}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}
                        <Link
                          href={`/projects/${project.slug}`}
                          aria-label={`Read notes for ${project.title}`}
                          title="Read notes"
                          className={buttonClassName({ variant: 'primary', size: 'icon' })}
                        >
                          <ArrowUpRight
                            className={`h-4 w-4 ${ARROW_MOTION.upRight}`}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
