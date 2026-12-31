import type { SectionHeaderProps } from '@/types';

export type { SectionHeaderProps };

/**
 * Minimal, stacked section and page header displaying section label, title, and subtitle in sequence.
 */
export function SectionHeader({
  section,
  title,
  subtitle,
  as = 'h2',
  accentSection = false,
  bordered = true,
  action,
  className = '',
}: SectionHeaderProps) {
  const Heading = as;
  const headingClassName =
    as === 'h1'
      ? 'mt-2.5 text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]'
      : 'mt-2 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-[2.25rem]';

  return (
    <div className={`${bordered ? 'border-b border-rule pb-6' : ''} ${className}`.trim()}>
      <p className={`text-xs font-medium ${accentSection ? 'text-foreground' : 'text-subtle'}`}>
        {section}
      </p>
      <Heading className={headingClassName}>{title}</Heading>
      {subtitle ? (
        <p className="mt-3 max-w-2xl line-clamp-2 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
          {subtitle}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
