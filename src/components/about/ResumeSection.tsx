import { SectionHeader } from '@/components/ui/SectionHeader';
import type { ResumeEntry, ResumeSectionProps } from '@/types';

export type { ResumeEntry };

/**
 * Minimal, box-free resume timeline section listing entries in a vertical single-column stack.
 */
export function ResumeSection({ section, title, subtitle, entries }: ResumeSectionProps) {
  return (
    <section className="grid grid-cols-1 gap-10 border-b border-rule py-14 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        <SectionHeader bordered={false} section={section} title={title} subtitle={subtitle} />
      </div>

      <div className="divide-y divide-rule lg:col-span-8">
        {entries.map(entry => (
          <article key={`${entry.title}-${entry.from}`} className="py-8 first:pt-0 last:pb-0">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
                  {entry.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-ink">
                  {[entry.organization, entry.employmentType, entry.location]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-subtle tabular-nums">
                {entry.from} — {entry.to}
              </span>
            </div>

            {entry.summary ? (
              <p className="mt-4 text-justify text-[15px] leading-relaxed text-muted-ink">
                {entry.summary}
              </p>
            ) : null}

            {entry.highlights?.length ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-justify text-[15px] leading-relaxed text-muted-ink marker:text-subtle">
                {entry.highlights.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}

            {entry.focus ? (
              <p className="mt-4 font-mono text-xs text-subtle">{entry.focus}</p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
