import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { ARROW_MOTION } from '@/components/ui/button';
import { getAdjacentProjectEntries, getAllProjects, getProjectBySlug } from '@/lib/content/loader';
import { getDomainById } from '@/lib/content/taxonomy';
import { buildProjectJsonLd } from '@/lib/seo/structured-data';
import { MdxContent } from '@/components/mdx/MdxContent';
import { ArticleReaderShell } from '@/components/journal/ArticleReaderShell';
import type { ProjectDetailProps } from '@/types';

export function generateStaticParams() {
  return getAllProjects().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — Case Study`,
    description: project.problemStatement,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const domain = getDomainById(project.domain);
  const { previous, next } = getAdjacentProjectEntries(project.slug);
  const jsonLd = buildProjectJsonLd(project);

  const stackSection =
    project.technologies.length > 0 ? (
      <div className="border-t border-rule pt-6">
        <div className="text-xs font-medium text-subtle">Stack</div>
        <p className="mt-2.5 font-mono text-xs leading-relaxed text-muted-ink">
          {project.technologies.join(' · ')}
        </p>
      </div>
    ) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ArticleReaderShell
        slug={project.slug}
        title={project.title}
        headings={project.headings}
        tags={project.tags}
        backHref="/projects"
        backLabel="Back to projects"
        tagsHrefPrefix={null}
        sidebarSection={stackSection}
      >
        <article>
          {/* Project Header */}
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
              <span className="font-medium text-foreground">{domain.title}</span>
              <span aria-hidden="true">/</span>
              <span className="text-muted-ink">{project.category}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-muted-ink sm:text-base">
              {project.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-rule py-4 text-xs text-subtle">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-foreground">{project.code}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.readingTime}
                </span>
              </div>

              {(project.githubUrl || project.demoUrl) && (
                <div className="flex items-center gap-4">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <span>Source</span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`}
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <span>Demo</span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 ${ARROW_MOTION.upRight}`}
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </header>

          {/* Main MDX Body */}
          <div className="pt-8">
            <MdxContent source={project.content} />
          </div>

          {/* Previous / Next Navigation */}
          {(previous || next) && (
            <nav
              aria-label="Adjacent projects"
              className="mt-12 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link href={`/projects/${previous.slug}`} className="group block">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                    <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} aria-hidden="true" />
                    <span>Previous project</span>
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                    {previous.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link href={`/projects/${next.slug}`} className="group block sm:text-right">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
                    <span>Next project</span>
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
