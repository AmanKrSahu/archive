import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JournalNoteCard } from '@/components/journal/JournalNoteCard';
import { EmptyStatePlaceholder } from '@/components/shared/EmptyStatePlaceholder';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ARROW_MOTION } from '@/components/ui/button';
import type { RecentObservationsSectionProps } from '@/types';

export function RecentObservationsSection({ articles }: RecentObservationsSectionProps) {
  return (
    <section className="mx-auto max-w-350 px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
      <SectionHeader
        section="Journal"
        title="Latest notes & learnings"
        subtitle="Recent write-ups on derivations, concepts, and experiments from my study notebook."
        action={
          <Link
            href="/journal"
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted-ink hover:text-foreground hover:underline underline-offset-4"
          >
            <span>View all notes</span>
            <ArrowRight className={`h-3.5 w-3.5 ${ARROW_MOTION.right}`} />
          </Link>
        }
      />

      {articles.length === 0 ? (
        <EmptyStatePlaceholder
          icon={BookOpen}
          title="No journal notes yet"
          description="Notes, derivations, and small experiments will appear here as I write them."
          className="mt-10"
        />
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <JournalNoteCard key={article.slug} entry={article} />
          ))}
        </div>
      )}
    </section>
  );
}
