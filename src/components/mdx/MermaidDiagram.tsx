'use client';

import { useEffect, useId, useState } from 'react';
import type { MermaidDiagramProps } from '@/types';

export function MermaidDiagram({ chart = '', caption }: MermaidDiagramProps) {
  const uniqueId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import('mermaid')).default;
        const isDark = document.documentElement.classList.contains('dark');
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? 'dark' : 'neutral',
          fontFamily: 'var(--font-sans), sans-serif',
          themeVariables: isDark
            ? {
                primaryColor: '#242424',
                primaryTextColor: '#ffffff',
                primaryBorderColor: '#525252',
                lineColor: '#a3a3a3',
                secondaryColor: '#171717',
                tertiaryColor: '#000000',
              }
            : {
                primaryColor: '#f7f7f7',
                primaryTextColor: '#000000',
                primaryBorderColor: '#262626',
                lineColor: '#262626',
                secondaryColor: '#efefef',
                tertiaryColor: '#ffffff',
              },
        });

        const { svg: renderedSvg } = await mermaid.render(`mmd-${uniqueId}`, chart.trim());
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Diagram rendering unavailable');
        }
      }
    }

    renderDiagram();

    const observer = new MutationObserver(() => {
      renderDiagram();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, uniqueId]);

  return (
    <figure className="my-10 bg-background">
      <div className="overflow-x-auto py-2">
        {svg ? (
          <div
            className="flex justify-center [&_div]:hyphens-none [&_div]:text-center [&_p]:hyphens-none [&_p]:text-center [&>svg]:h-auto [&>svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : error ? (
          <pre className="font-mono text-xs text-muted-ink">{chart.trim()}</pre>
        ) : (
          <div className="py-8 text-center text-xs text-subtle">Rendering diagram…</div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs leading-relaxed text-subtle">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
