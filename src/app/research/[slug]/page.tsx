import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, FlaskConical } from 'lucide-react';
import { ARROW_MOTION } from '@/components/ui/button';
import {
  getAdjacentResearchEntries,
  getAllResearchEntries,
  getResearchEntryBySlug,
} from '@/lib/content/loader';
import { getDomainById } from '@/lib/content/taxonomy';
import { buildResearchJsonLd } from '@/lib/seo/structured-data';
import { formatArchiveDate } from '@/lib/utils/headings';
import { MdxContent } from '@/components/mdx/MdxContent';
import { ArticleReaderShell } from '@/components/journal/ArticleReaderShell';
import type { ResearchDetailProps } from '@/types';

export function generateStaticParams() {
  return getAllResearchEntries().map(entry => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: ResearchDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getResearchEntryBySlug(slug);
  if (!entry) return { title: 'Research Not Found' };

  return {
    title: entry.title,
    description: entry.researchQuestion,
  };
}

export default async function ResearchDetailPage({ params }: ResearchDetailProps) {
  const { slug } = await params;
  const entry = getResearchEntryBySlug(slug);
  if (!entry) notFound();

  const domain = getDomainById(entry.domain);
  const { previous, next } = getAdjacentResearchEntries(entry.slug);
  const jsonLd = buildResearchJsonLd(entry);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ArticleReaderShell
        slug={entry.slug}
        title={entry.title}
        headings={entry.headings}
        tags={entry.tags}
        backHref="/research"
        backLabel="Back to research"
        tagsHrefPrefix={null}
      >
        <article>
          {/* Research Header */}
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
              <Link
                href={`/research?domain=${entry.domain}`}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {domain.title}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-muted-ink">{entry.category}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
              {entry.title}
            </h1>
            <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-muted-ink sm:text-base">
              {entry.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-rule py-4 text-xs text-subtle">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <FlaskConical className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                {entry.status}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{formatArchiveDate(entry.publishedAt)}</span>
              {entry.updatedAt ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Updated {formatArchiveDate(entry.updatedAt)}
                  </span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {entry.readingTime}
              </span>
            </div>
          </header>

          {/* Core Question Anchor */}
          <div className="pt-8">
            <div className="border-l-2 border-foreground pl-5">
              <div className="text-xs font-medium text-subtle">Core question</div>
              <p className="mt-1.5 text-justify font-serif text-base italic leading-relaxed text-foreground sm:text-[17px]">
                {entry.researchQuestion}
              </p>
            </div>
          </div>

          {/* Main MDX Body */}
          <div className="pt-8">
            <MdxContent source={entry.content} />
          </div>

          {/* Previous / Next Navigation */}
          {(previous || next) && (
            <nav
              aria-label="Adjacent research notes"
              className="mt-12 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link href={`/research/${previous.slug}`} className="group block">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                    <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} aria-hidden="true" />
                    <span>Previous note</span>
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                    {previous.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link href={`/research/${next.slug}`} className="group block sm:text-right">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                    <span>Next note</span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${ARROW_MOTION.right}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                    {next.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </article>
      </ArticleReaderShell>
    </>
  );
}
