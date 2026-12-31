'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ListFilter, RotateCcw, Search, X } from 'lucide-react';
import type {
  ActiveFilterChip,
  CompactSelectProps,
  ExplorerToolbarProps,
  FilterMultiSelectProps,
  FilterOption,
} from '@/types';

export type { ActiveFilterChip, FilterOption };

/**
 * Compact inline multi-select dropdown for use inside filter popovers without nested portal conflicts.
 */
export function FilterMultiSelect({
  options,
  value,
  onChange,
  placeholder,
  ariaLabel,
}: FilterMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const listboxId = useId();

  const selectedOptions = useMemo(
    () => options.filter(opt => value.some(v => v.toLowerCase() === opt.value.toLowerCase())),
    [options, value]
  );

  const toggleValue = (optionValue: string) => {
    const exists = value.some(v => v.toLowerCase() === optionValue.toLowerCase());
    if (exists) {
      onChange(value.filter(v => v.toLowerCase() !== optionValue.toLowerCase()));
    } else {
      onChange([...value, optionValue]);
    }
  };

  return (
    <div className="w-full min-w-0">
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel ?? placeholder}
        onClick={() => setOpen(prev => !prev)}
        className="flex h-8 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-full border border-rule bg-background px-3 text-xs text-foreground transition-colors hover:border-(--border-strong) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="flex min-w-0 flex-1 items-center gap-1.5 text-left">
          {selectedOptions.length === 0 ? (
            <span className="truncate text-subtle">{placeholder}</span>
          ) : selectedOptions.length === 1 ? (
            <span className="truncate font-medium text-foreground">
              {selectedOptions[0]!.label}
            </span>
          ) : (
            <span className="truncate font-medium text-foreground">
              {selectedOptions.length} selected
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-subtle transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open ? (
        <div className="mt-1.5 rounded-xl border border-rule bg-background p-1 shadow-sm">
          {selectedOptions.length > 0 ? (
            <div className="flex items-center justify-between border-b border-rule px-2 py-1 text-[11px] text-subtle">
              <span className="tabular-nums">{selectedOptions.length} selected</span>
              <button
                type="button"
                onClick={() => onChange([])}
                className="cursor-pointer font-medium text-foreground underline-offset-4 hover:underline"
              >
                Clear
              </button>
            </div>
          ) : null}

          <div
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            aria-label={ariaLabel ?? placeholder}
            className="no-scrollbar max-h-44 space-y-0.5 overflow-y-auto p-0.5"
          >
            {options.map(option => {
              const checked = value.some(v => v.toLowerCase() === option.value.toLowerCase());
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => toggleValue(option.value)}
                  className={`flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors hover:bg-foreground/5 ${
                    checked ? 'font-medium text-foreground' : 'text-muted-ink'
                  }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                      checked
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-(--border-strong) bg-background'
                    }`}
                  >
                    {checked ? <Check className="h-2.5 w-2.5" /> : null}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{option.label}</span>
                  {option.count !== undefined ? (
                    <span className="shrink-0 font-mono text-[10px] text-subtle tabular-nums">
                      {option.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Monochrome pill select menu with outside-click and Escape dismissal.
 */
export function CompactSelect({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'default',
  className = '',
}: CompactSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const activeOption = options.find(opt => opt.value === value) ?? options[0];
  const triggerHeight = size === 'sm' ? 'h-8 px-3 text-xs' : 'h-9 px-3.5 text-xs';

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`.trim()}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => setOpen(prev => !prev)}
        className={`flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-full border border-rule bg-background text-foreground transition-colors hover:border-(--border-strong) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${triggerHeight}`}
      >
        <span className="truncate font-medium">{activeOption?.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-subtle transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="no-scrollbar absolute right-0 top-full z-50 mt-1.5 max-h-60 min-w-full max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-rule bg-background p-1 shadow-lg"
        >
          {options.map(option => {
            const selected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg py-1.5 pr-2.5 pl-2 text-left text-xs transition-colors hover:bg-foreground/5 ${
                  selected ? 'font-medium text-foreground' : 'text-muted-ink'
                }`}
              >
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                  {selected ? <Check className="h-3.5 w-3.5 text-foreground" /> : null}
                </span>
                <span className="truncate">{option.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Shared borderless search, popover filter, and sort toolbar used across Journal, Projects, and Research.
 */
export function ExplorerToolbar({
  query,
  onQueryChange,
  searchPlaceholder,
  filterTitle,
  activeFilterCount,
  onResetFilters,
  filterContent,
  sortOptions,
  sortBy,
  onSortChange,
  summaryText,
  activeChips,
  hasAnyFilter,
}: ExplorerToolbarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filtersOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (filterPopoverRef.current && !filterPopoverRef.current.contains(e.target as Node)) {
        setFiltersOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFiltersOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [filtersOpen]);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md sm:flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full rounded-full border border-rule bg-background pr-9 pl-10 text-base text-foreground placeholder:text-subtle focus:border-(--border-strong) focus:outline-none sm:text-sm"
          />
          {query ? (
            <button
              key="clear-query"
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-subtle hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2 sm:flex-wrap">
          <div ref={filterPopoverRef} className="relative shrink-0">
            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen(prev => !prev)}
              className={`group inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                activeFilterCount > 0
                  ? 'border-foreground bg-background text-foreground'
                  : 'border-rule bg-background text-foreground hover:border-(--border-strong)'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 ? (
                <span
                  key="filter-count"
                  className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold text-background tabular-nums"
                >
                  {activeFilterCount}
                </span>
              ) : null}
              <ChevronDown
                className={`h-3.5 w-3.5 text-subtle transition-transform duration-200 ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {filtersOpen ? (
              <div
                key="filter-popover"
                className="no-scrollbar absolute left-0 top-full z-40 mt-2 max-h-[min(78dvh,34rem)] w-[calc(100vw-2rem)] max-w-80 space-y-3.5 overflow-y-auto rounded-2xl border border-rule bg-background p-4 shadow-xl sm:left-auto sm:right-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{filterTitle}</span>
                  {activeFilterCount > 0 ? (
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="cursor-pointer text-xs text-subtle underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Reset all
                    </button>
                  ) : null}
                </div>
                {filterContent}
              </div>
            ) : null}
          </div>

          <CompactSelect
            ariaLabel="Sort items"
            options={sortOptions}
            value={sortBy}
            onChange={onSortChange}
            className="min-w-0 flex-1 sm:w-40.5 sm:flex-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-subtle">
        <div className="flex flex-wrap items-center gap-2">
          <span>{summaryText}</span>

          {activeChips.map(chip => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-foreground/10 px-2.5 py-0.5 text-[11px] font-medium text-foreground transition-colors hover:bg-foreground/15"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>

        {hasAnyFilter ? (
          <button
            key="reset-filters"
            type="button"
            onClick={onResetFilters}
            className="inline-flex cursor-pointer items-center gap-1 text-xs text-foreground hover:opacity-75"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
