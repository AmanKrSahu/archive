'use client';

import { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';
import { buttonClassName } from '@/components/ui/button';
import type { ImageFigureProps } from '@/types';

export function ImageFigure({ src, alt, figureNumber, caption }: ImageFigureProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <figure className="my-10 bg-background">
        <div className="relative overflow-hidden rounded-xl border border-rule bg-background">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={() => setOpen(true)}
            className="h-auto w-full cursor-zoom-in object-contain transition-transform duration-300 hover:scale-[1.01]"
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Zoom figure"
            className={buttonClassName({
              variant: 'outline',
              className: 'absolute right-3 top-3 backdrop-blur-xs',
            })}
          >
            <Maximize2 className="h-4 w-4" />
            <span>Inspect</span>
          </button>
        </div>
        {(figureNumber || caption) && (
          <figcaption className="mt-3 flex flex-wrap items-baseline gap-2 text-xs leading-relaxed text-subtle">
            {figureNumber ? <span className="font-mono">Fig. {figureNumber}</span> : null}
            <span>{caption ?? alt}</span>
          </figcaption>
        )}
      </figure>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption ?? alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-xl border border-(--border-strong) bg-background p-3"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close zoomed figure"
              className={buttonClassName({
                variant: 'outline',
                size: 'icon',
                className: 'absolute right-3 top-3 z-10',
              })}
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="max-h-[78vh] w-auto object-contain" />
            {(figureNumber || caption) && (
              <div className="mt-2 border-t border-rule pt-2 text-sm text-muted-ink">
                {figureNumber ? (
                  <span className="mr-2 font-mono text-xs text-subtle">Fig. {figureNumber}</span>
                ) : null}
                <span>{caption ?? alt}</span>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
