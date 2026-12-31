import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ARROW_MOTION } from '@/components/ui/button';
import { EmptyStatePlaceholder } from '@/components/shared/EmptyStatePlaceholder';
import { getAllBooks } from '@/lib/content/books';
import { getDomainById } from '@/lib/content/taxonomy';

export const metadata: Metadata = {
  title: 'Books | Journal',
  description: 'Curated reading tracks organizing study notes into ordered chapters and subtopics.',
};

export default function JournalBooksPage() {
  const books = getAllBooks();

  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <Link
        href="/journal"
        className="group mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} aria-hidden="true" />
        <span>All Journal Notes</span>
      </Link>

      <SectionHeader
        as="h1"
        accentSection
        section="Books"
        title="Curated Books"
        subtitle="Ordered reading tracks grouping study notes into structured chapters and subtopics."
        className="pb-8"
      />

      {books.length === 0 ? (
        <div className="mt-10">
          <EmptyStatePlaceholder
            icon={BookOpen}
            title="No books published yet"
            description="Curated multi-chapter reading tracks will appear here once assembled."
          />
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {books.map(book => {
            const domain = getDomainById(book.domain);
            return (
              <Link
                key={book.slug}
                href={`/journal/books/${book.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-rule bg-background p-5 transition-colors hover:border-(--border-strong) sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-subtle">
                    <span>{domain.title}</span>
                    <span className="font-mono tabular-nums">
                      {book.chapters.length} chapters · {book.totalNotes} notes
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground underline-offset-4 group-hover:underline">
                    {book.title}
                  </h2>

                  <p className="mt-2 text-justify text-sm leading-relaxed text-muted-ink">
                    {book.subtitle}
                  </p>

                  <ol className="mt-5 divide-y divide-rule border-y border-rule">
                    {book.chapters.slice(0, 2).map(chapter => (
                      <li
                        key={chapter.id}
                        className="flex items-center justify-between gap-3 py-3 text-sm"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="w-6 shrink-0 text-center font-mono text-sm font-medium text-subtle tabular-nums">
                            {chapter.index}
                          </span>
                          <span className="truncate font-medium text-foreground">
                            {chapter.title}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-subtle tabular-nums">
                          {chapter.notes.length} {chapter.notes.length === 1 ? 'note' : 'notes'}
                        </span>
                      </li>
                    ))}
                    {book.chapters.length > 2 ? (
                      <li className="py-2.5 text-center font-mono text-xs text-subtle tabular-nums">
                        +{book.chapters.length - 2} more{' '}
                        {book.chapters.length - 2 === 1 ? 'chapter' : 'chapters'}
                      </li>
                    ) : null}
                  </ol>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-subtle">
                  <span className="font-mono tabular-nums">{book.totalMinutes} min total</span>
                  <span className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 group-hover:underline">
                    <span>Open book</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
