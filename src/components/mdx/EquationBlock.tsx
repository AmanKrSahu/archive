'use client';

import { useMemo } from 'react';
import katex from 'katex';
import { CopyButton } from '@/components/mdx/CopyButton';
import type { EquationBlockProps } from '@/types';

export function EquationBlock({ latex, number, title, note }: EquationBlockProps) {
  const renderedHtml = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return '';
    }
  }, [latex]);

  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-rule bg-background px-5 py-2.5">
        <div className="flex min-w-0 items-baseline gap-2.5 text-xs">
          {number ? (
            <span className="shrink-0 font-mono text-subtle tabular-nums">({number})</span>
          ) : null}
          {title ? (
            <span className="truncate font-medium text-foreground">{title}</span>
          ) : (
            <span className="font-medium text-foreground">Equation</span>
          )}
        </div>
        <CopyButton value={latex} label="Copy LaTeX" copiedLabel="Copied LaTeX" iconOnly />
      </div>
      <div className="equation-body overflow-x-auto px-3 py-5 text-center sm:px-5 sm:py-6">
        {renderedHtml ? (
          <div
            className="inline-block min-w-full"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        ) : (
          <code className="font-mono text-sm">{latex}</code>
        )}
      </div>
      {note ? (
        <figcaption className="border-t border-rule px-5 py-3 text-xs leading-relaxed text-subtle">
          {note}
        </figcaption>
      ) : null}
    </figure>
  );
}
