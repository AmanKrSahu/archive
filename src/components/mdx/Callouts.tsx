import { AlertTriangle, BookOpen, Compass, Info, Lightbulb, Sigma } from 'lucide-react';
import type { BaseBlockProps } from '@/types';

export function DefinitionBlock({ title, number, children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-(--border-strong) bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
        <BookOpen className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>
          Definition{number ? ` ${number}` : ''}
          {title ? ` — ${title}` : ''}
        </span>
      </div>
      <div className="mt-2 text-justify text-[0.96rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export function TheoremBlock({ title, number, children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-foreground bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
        <Sigma className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>
          Theorem{number ? ` ${number}` : ''}
          {title ? ` — ${title}` : ''}
        </span>
      </div>
      <div className="mt-2 text-justify text-[0.98rem] leading-relaxed text-foreground [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export function ProofBlock({ title = 'Proof', children }: BaseBlockProps) {
  return (
    <details open className="my-7 border-l-2 border-rule bg-background pl-5 py-1">
      <summary className="cursor-pointer select-none text-xs font-medium text-muted-ink hover:text-foreground">
        {title}
      </summary>
      <div className="mt-2.5 text-justify text-[0.95rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
        <div className="mt-2 text-right font-mono text-xs text-subtle">Q.E.D. □</div>
      </div>
    </details>
  );
}

export function ExampleBlock({ title = 'Worked example', children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-rule bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-ink">
        <Compass className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="mt-2 text-justify text-[0.96rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export function IntuitionBlock({ title = 'Intuition', children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-rule bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
        <Lightbulb className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="mt-2 text-justify text-[0.96rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export function ImportantNote({ title = 'Note', children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-(--border-strong) bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
        <Info className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="mt-2 text-justify text-[0.95rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export function WarningBlock({ title = 'Important caveat', children }: BaseBlockProps) {
  return (
    <aside className="my-8 border-l-2 border-foreground bg-background pl-5 py-1">
      <div className="flex items-center gap-2 text-xs font-medium text-foreground">
        <AlertTriangle className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="mt-2 text-justify text-[0.95rem] leading-relaxed text-muted-ink [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
