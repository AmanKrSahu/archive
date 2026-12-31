import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { ARROW_MOTION } from '@/components/ui/button';
import { formatArchiveDate } from '@/lib/utils/headings';
import type { JournalNoteCardProps } from '@/types';

/**
 * Minimal, monochrome journal card shared across Home and Journal views.
 */
export function JournalNoteCard({ entry }: JournalNoteCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-rule bg-background p-5 transition-colors hover:border-(--border-strong) sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-3 text-xs text-subtle">
          <span className="truncate font-medium">{entry.category}</span>
          <span className="shrink-0 font-mono text-[11px] tabular-nums">
            {formatArchiveDate(entry.publishedAt)}
          </span>
        </div>

        <h3 className="mt-3.5 text-[17px] font-semibold leading-snug tracking-tight text-foreground">
          <Link
            href={`/journal/${entry.slug}`}
            className="transition-opacity group-hover:opacity-80 before:absolute before:inset-0"
          >
            {entry.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-justify text-[13.5px] leading-relaxed text-muted-ink">
          {entry.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-rule pt-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-subtle">
          <Clock className="h-3.5 w-3.5" />
          <span>{entry.readingTime}</span>
        </span>

        <Link
          href={`/journal/${entry.slug}`}
          className="relative z-10 inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          <span>Read</span>
          <ArrowUpRight className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`} />
        </Link>
      </div>
    </article>
  );
}
