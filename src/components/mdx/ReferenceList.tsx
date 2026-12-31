import type { ReferenceListProps } from '@/types';

export function ReferenceList({ items = [], title = 'References' }: ReferenceListProps) {
  return (
    <section className="my-10">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      <ol className="mt-4 space-y-3.5">
        {items.map((item, idx) => (
          <li key={item.id ?? idx} className="flex gap-3.5 text-sm leading-relaxed">
            <span className="shrink-0 font-mono text-xs text-subtle tabular-nums">[{idx + 1}]</span>
            <div className="min-w-0">
              <p className="text-justify text-ink">
                {item.authors} ({item.year}). <span className="italic">{item.title}</span>.{' '}
                <span className="text-muted-ink">{item.venue}</span>.
              </p>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs font-medium text-muted-ink underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Source ↗
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
