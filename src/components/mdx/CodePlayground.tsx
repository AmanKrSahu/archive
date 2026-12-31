'use client';

import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { buttonClassName } from '@/components/ui/button';
import { CopyButton } from '@/components/mdx/CopyButton';
import type { CodePlaygroundProps } from '@/types';

export function CodePlayground({
  title,
  language = 'python',
  initialCode = '',
  expectedOutput = '',
  notes,
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode.trim());
  const [outputVisible, setOutputVisible] = useState(true);
  const [runCount, setRunCount] = useState(1);

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-background px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-subtle">{language}</span>
          <span aria-hidden="true" className="text-(--border-strong)">
            ·
          </span>
          <span className="font-medium text-foreground">{title}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton value={code} label="Copy" />
          <button
            type="button"
            onClick={() => {
              setCode(initialCode.trim());
              setRunCount(c => c + 1);
            }}
            className={buttonClassName({ variant: 'outline' })}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setOutputVisible(true);
              setRunCount(c => c + 1);
            }}
            className={buttonClassName({ variant: 'primary' })}
          >
            <Play className="h-4 w-4" />
            <span>Run</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-rule lg:col-span-7 lg:border-b-0 lg:border-r">
          <textarea
            aria-label={`${title} code editor`}
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck={false}
            rows={Math.min(16, Math.max(7, code.split('\n').length + 1))}
            className="w-full resize-y bg-background p-4 font-mono text-[13px] leading-relaxed text-ink focus:outline-none"
          />
        </div>
        <div className="flex flex-col justify-between bg-background p-4 lg:col-span-5">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-subtle">
              <span className="font-medium">Reference output</span>
              <span className="font-mono tabular-nums">Pass #{runCount}</span>
            </div>
            {outputVisible ? (
              <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink">
                {expectedOutput.trim()}
              </pre>
            ) : null}
          </div>
          {notes ? (
            <p className="mt-4 border-t border-rule pt-2.5 text-xs text-muted-ink">{notes}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
