import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, History } from 'lucide-react';
import { ARROW_MOTION } from '@/components/ui/button';
import {
  getAdjacentJournalEntries,
  getAllJournalEntries,
  getJournalEntryBySlug,
  getRelatedJournalEntries,
} from '@/lib/content/loader';
import { getBookNoteContext } from '@/lib/content/books';
import { getDomainById } from '@/lib/content/taxonomy';
import { buildArticleJsonLd } from '@/lib/seo/structured-data';
import { formatArchiveDate } from '@/lib/utils/headings';
import { MdxContent } from '@/components/mdx/MdxContent';
import { ArticleReaderShell } from '@/components/journal/ArticleReaderShell';
import type { ArticlePageProps } from '@/types';

export function generateStaticParams() {
  return getAllJournalEntries({ includeDrafts: true, includeArchived: true }).map(entry => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalEntryBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
  };
}

export default async function JournalArticlePage({ params, searchParams }: ArticlePageProps) {
  const { slug } = await params;
  const { book: bookSlug } = await searchParams;
  const article = getJournalEntryBySlug(slug);
  if (!article) notFound();

  const domain = getDomainById(article.domain);
  const bookContext = getBookNoteContext(bookSlug, article.slug);
  const adjacent = getAdjacentJournalEntries(article.slug);
  const previous = bookContext ? bookContext.previous : adjacent.previous;
  const next = bookContext ? bookContext.next : adjacent.next;
  const navQuery = bookContext ? `?book=${encodeURIComponent(bookContext.book.slug)}` : '';
  const related = getRelatedJournalEntries(article, 3);
  const jsonLd = buildArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ArticleReaderShell
        slug={article.slug}
        title={article.title}
        headings={article.headings}
        tags={article.tags}
        prerequisites={article.prerequisites}
        backHref={bookContext ? `/journal/books/${bookContext.book.slug}` : undefined}
        backLabel={bookContext ? `Back to ${bookContext.book.title}` : undefined}
      >
        <article>
          {/* Article Header */}
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
              <Link
                href={`/journal?domain=${article.domain}`}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {domain.title}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={`/journal?category=${encodeURIComponent(article.category)}`}
                className="text-muted-ink transition-colors hover:text-foreground"
              >
                {article.category}
              </Link>
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-muted-ink sm:text-base">
              {article.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-rule py-4 text-xs text-subtle">
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatArchiveDate(article.publishedAt)}
              </span>
              {article.updatedAt ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Updated {formatArchiveDate(article.updatedAt)}
                  </span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>
          </header>

          {/* Main MDX Body */}
          <div className="pt-8">
            <MdxContent source={article.content} />
          </div>

          {/* Revision History */}
          {article.revisions && article.revisions.length > 0 ? (
            <section className="mt-12 border-t border-rule pt-8">
              <div className="flex items-center gap-2 text-xs font-medium text-subtle">
                <History className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Revision log</span>
              </div>
              <ul className="mt-4 divide-y divide-rule border-y border-rule text-sm text-muted-ink">
                {article.revisions.map((rev, idx) => (
                  <li key={idx} className="flex gap-5 py-3">
                    <span className="shrink-0 font-mono text-xs text-subtle tabular-nums">
                      {rev.date}
                    </span>
                    <span className="text-justify">{rev.note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Connected Entries — minimal hairline-divided list */}
          {related.length > 0 ? (
            <section className="mt-12 border-t border-rule pt-8">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Connected entries
              </h2>
              <ul className="mt-4 divide-y divide-rule border-y border-rule">
                {related.map(item => (
                  <li key={item.slug}>
                    <Link
                      href={`/journal/${item.slug}`}
                      className="group flex flex-col gap-1.5 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                        {item.title}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-subtle transition-colors group-hover:text-foreground">
                        <span>{item.category}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`}
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Adjacent journal entries"
            className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2"
          >
            {previous ? (
              <Link href={`/journal/${previous.slug}${navQuery}`} className="group block">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                  <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} aria-hidden="true" />
                  <span>{bookContext ? 'Previous in book' : 'Previous note'}</span>
                </div>
                <div className="mt-1.5 text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                  {previous.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link href={`/journal/${next.slug}${navQuery}`} className="group block sm:text-right">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                  <span>{bookContext ? 'Next in book' : 'Next note'}</span>
                  <ArrowRight className={`h-3.5 w-3.5 ${ARROW_MOTION.right}`} aria-hidden="true" />
                </div>
                <div className="mt-1.5 text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                  {next.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </ArticleReaderShell>
    </>
  );
}
