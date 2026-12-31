'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ARROW_MOTION } from '@/components/ui/button';
import { TableOfContents } from '@/components/journal/TableOfContents';
import type { ArticleReaderShellProps } from '@/types';

export function ArticleReaderShell({
  headings,
  tags,
  prerequisites,
  backHref = '/journal',
  backLabel = 'Back to journal',
  tagsHrefPrefix = '/journal?q=',
  sidebarSection,
  children,
}: ArticleReaderShellProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setProgress(pct);
    }

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <>
      {/* Fixed Top Reading Progress Bar */}
      <div aria-hidden="true" className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-rule">
        <div
          className="h-full bg-foreground transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-350 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
        <div className="mb-7 sm:mb-10">
          <Link
            href={backHref}
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted-ink transition-colors hover:text-foreground"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${ARROW_MOTION.left}`} />
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Article Column — automatic responsive width capped for comfortable reading */}
          <div className="min-w-0 lg:col-span-8 xl:col-span-9">
            <div className="mx-auto w-full max-w-[74ch]">
              <TableOfContents headings={headings} variant="mobile" />
              {children}
            </div>
          </div>

          {/* Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <div className="sticky top-24 space-y-8 bg-background">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-subtle">Reading progress</span>
                  <span className="font-mono text-muted-ink tabular-nums">{progress}%</span>
                </div>
                <div className="mt-2.5 h-0.5 w-full overflow-hidden bg-rule">
                  <div className="h-full bg-foreground" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <TableOfContents headings={headings} variant="desktop" />

              {sidebarSection}

              {prerequisites && prerequisites.length > 0 ? (
                <div className="border-t border-rule pt-6">
                  <div className="text-xs font-medium text-subtle">Prerequisites</div>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] leading-snug text-muted-ink">
                    {prerequisites.map(pre => (
                      <li key={pre}>· {pre}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {tags.length > 0 ? (
                <div className="border-t border-rule pt-6">
                  <div className="text-xs font-medium text-subtle">Topics</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {tags.map(tag =>
                      tagsHrefPrefix ? (
                        <Link
                          key={tag}
                          href={`${tagsHrefPrefix}${encodeURIComponent(tag)}`}
                          className="rounded-full border border-rule bg-background px-2.5 py-0.5 text-xs text-muted-ink transition-colors hover:border-(--border-strong) hover:text-foreground"
                        >
                          {tag}
                        </Link>
                      ) : (
                        <span
                          key={tag}
                          className="rounded-full border border-rule bg-background px-2.5 py-0.5 text-xs text-muted-ink"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
