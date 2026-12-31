'use client';

import { ZoomIn, ZoomOut } from 'lucide-react';

export interface DiagramZoomControlsProps {
  zoom: number;
  onZoomChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function DiagramZoomControls({
  zoom,
  onZoomChange,
  min = 0.75,
  max = 2,
  step = 0.25,
}: DiagramZoomControlsProps) {
  const canZoomOut = zoom > min + 0.001;
  const canZoomIn = zoom < max - 0.001;

  return (
    <div
      className="inline-flex h-7 items-center gap-0.5 rounded-full border border-rule bg-background px-1"
      role="group"
      aria-label="Diagram zoom controls"
    >
      <button
        type="button"
        onClick={() => onZoomChange(Math.max(min, Number((zoom - step).toFixed(2))))}
        disabled={!canZoomOut}
        aria-label="Zoom out"
        title="Zoom out"
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-muted-ink transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ZoomOut className="h-3 w-3" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onZoomChange(1)}
        aria-label="Reset zoom to 100%"
        title="Reset zoom"
        className="inline-flex h-5 min-w-10 cursor-pointer items-center justify-center rounded-full px-1.5 font-mono text-[10.5px] leading-none text-muted-ink tabular-nums transition-colors hover:text-foreground"
      >
        {Math.round(zoom * 100)}%
      </button>
      <button
        type="button"
        onClick={() => onZoomChange(Math.min(max, Number((zoom + step).toFixed(2))))}
        disabled={!canZoomIn}
        aria-label="Zoom in"
        title="Zoom in"
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-muted-ink transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ZoomIn className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
