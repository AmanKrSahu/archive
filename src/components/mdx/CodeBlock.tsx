import { codeToHtml } from 'shiki';
import { CopyButton } from '@/components/mdx/CopyButton';
import type { CodeBlockProps } from '@/types';

export async function CodeBlock({ code, language = 'text', filename }: CodeBlockProps) {
  const trimmed = code.replace(/\n$/, '');
  let html = '';

  try {
    html = await codeToHtml(trimmed, {
      lang: language,
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: 'light',
    });
  } catch {
    html = await codeToHtml(trimmed, {
      lang: 'text',
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: 'light',
    });
  }

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-rule bg-background px-4 py-2">
        <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs text-subtle">
          <span className="shrink-0 text-foreground">{language}</span>
          {filename ? (
            <>
              <span aria-hidden="true">/</span>
              <span className="truncate">{filename}</span>
            </>
          ) : null}
        </div>
        <div className="shrink-0">
          <CopyButton value={trimmed} label="Copy code" />
        </div>
      </div>
      <div className="shiki-wrapper overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
