import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { BOOKS } from '@/constants';
import { getBookBySlug } from '@/lib/content/books';
import { getDomainById } from '@/lib/content/taxonomy';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import type { BookDetailProps } from '@/types';

export function generateStaticParams() {
  return BOOKS.map(book => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: BookDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return { title: 'Book Not Found' };

  return {
    title: `${book.title} | Books`,
    description: book.subtitle,
  };
}

export default async function BookDetailPage({ params }: BookDetailProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const domain = getDomainById(book.domain);
  const firstNote = book.chapters.flatMap(ch => ch.notes)[0];

  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <Link
        href="/journal/books"
        className="group mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} aria-hidden="true" />
        <span>All Books</span>
      </Link>

      <header className="w-full">
        <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
          <Link
            href={`/journal?domain=${book.domain}`}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {domain.title}
          </Link>
          <span aria-hidden="true">/</span>
          <span>Book</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
          {book.title}
        </h1>

        <p className="mt-4 text-justify text-base leading-relaxed text-muted-ink sm:text-lg">
          {book.subtitle}
        </p>

        <div className="mt-7 flex flex-col gap-3.5 border-y border-rule py-4 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {book.chapters.length} chapters · {book.totalNotes} notes
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {book.totalMinutes} min total
            </span>
          </div>

          {firstNote ? (
            <Link
              href={`/journal/${firstNote.slug}?book=${book.slug}`}
              className={`group w-full sm:w-auto ${buttonClassName({ variant: 'primary' })}`}
            >
              <span>Start reading</span>
              <ArrowUpRight className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`} aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <p className="mt-6 text-justify text-sm leading-relaxed text-muted-ink">
          {book.description}
        </p>
      </header>

      <div className="mt-12 divide-y divide-rule border-t border-rule">
        {book.chapters.map(chapter => (
          <section key={chapter.id} className="py-10 first:pt-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rule font-mono text-sm font-medium text-foreground tabular-nums">
                  {chapter.index}
                </span>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {chapter.title}
                </h2>
              </div>
              <span className="pl-11 font-mono text-xs text-subtle tabular-nums sm:pl-0">
                {chapter.notes.length} {chapter.notes.length === 1 ? 'note' : 'notes'} ·{' '}
                {chapter.totalMinutes} min
              </span>
            </div>

            <p className="mt-3 text-justify text-sm leading-relaxed text-muted-ink">
              {chapter.description}
            </p>

            {chapter.notes.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-rule bg-background px-5 py-7 text-center">
                <p className="text-sm font-medium text-foreground">No notes in this chapter yet</p>
                <p className="mt-1 text-xs text-muted-ink">
                  Study notes for {chapter.title} will appear here as they are added.
                </p>
              </div>
            ) : (
              <ol className="mt-6 divide-y divide-rule rounded-xl border border-rule bg-background">
                {chapter.notes.map((note, idx) => (
                  <li key={note.slug}>
                    <Link
                      href={`/journal/${note.slug}?book=${book.slug}`}
                      className="group flex flex-col gap-3 p-4 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5 sm:py-4"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="w-7 shrink-0 text-center font-mono text-sm font-medium text-subtle tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                            {note.title}
                          </div>
                          <p className="mt-1 text-justify text-xs leading-relaxed text-muted-ink">
                            {note.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-4 pl-11 sm:justify-end sm:pl-0">
                        <span className="font-mono text-xs text-subtle tabular-nums">
                          {note.readingMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 group-hover:underline">
                          <span>Read</span>
                          <ArrowUpRight
                            className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
