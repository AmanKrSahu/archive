import type { EmptyStatePlaceholderProps } from '@/types';

export type { EmptyStatePlaceholderProps };

/**
 * Shared dashed monochrome placeholder for empty and filter-empty explorer views.
 */
export function EmptyStatePlaceholder({
  icon: Icon,
  title,
  description,
  action,
  className = '',
}: EmptyStatePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-rule bg-background px-6 py-14 text-center ${className}`.trim()}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rule bg-background text-foreground">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-ink">{description}</p>
      {action ? <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  );
}
