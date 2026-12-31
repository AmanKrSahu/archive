'use client';

import { useEffect, useId, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { DiagramZoomControls } from '@/components/diagrams/DiagramZoomControls';
import type {
  AnimatedWorkflowDiagramProps,
  DiagramAccent,
  NodeCardProps,
  WorkflowEdge,
} from '@/types';

const ACCENT_VAR: Record<DiagramAccent, { stroke: string; soft: string }> = {
  orange: { stroke: 'var(--wave-orange)', soft: 'var(--wave-orange-soft)' },
  violet: { stroke: 'var(--wave-violet)', soft: 'var(--wave-violet-soft)' },
  rose: { stroke: 'var(--wave-rose)', soft: 'var(--wave-rose-soft)' },
  lime: { stroke: 'var(--wave-lime)', soft: 'var(--wave-lime-soft)' },
  gold: { stroke: 'var(--wave-gold)', soft: 'var(--wave-gold-soft)' },
};

const ACCENT_KEYS: DiagramAccent[] = ['orange', 'violet', 'rose', 'lime', 'gold'];

function buildPath(edge: WorkflowEdge): string {
  const pts: [number, number][] = [edge.from, ...(edge.via ?? []), edge.to];
  if (pts.length === 2) {
    return `M ${pts[0]![0]} ${pts[0]![1]} L ${pts[1]![0]} ${pts[1]![1]}`;
  }
  const r = 10;
  let d = `M ${pts[0]![0]} ${pts[0]![1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1]!;
    const curr = pts[i]!;
    const next = pts[i + 1]!;
    const dx1 = Math.sign(curr[0] - prev[0]);
    const dy1 = Math.sign(curr[1] - prev[1]);
    const dx2 = Math.sign(next[0] - curr[0]);
    const dy2 = Math.sign(next[1] - curr[1]);
    const startX = curr[0] - dx1 * r;
    const startY = curr[1] - dy1 * r;
    const endX = curr[0] + dx2 * r;
    const endY = curr[1] + dy2 * r;
    d += ` L ${startX} ${startY} Q ${curr[0]} ${curr[1]} ${endX} ${endY}`;
  }
  const last = pts[pts.length - 1]!;
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

function samplePoint(edge: WorkflowEdge, progress: number): [number, number] {
  const pts: [number, number][] = [edge.from, ...(edge.via ?? []), edge.to];
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1]![0] - pts[i]![0], pts[i + 1]![1] - pts[i]![1]);
    segLengths.push(len);
    total += len;
  }
  if (total === 0) return pts[0]!;
  let target = Math.max(0, Math.min(1, progress)) * total;
  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i]!;
    if (target <= len || i === segLengths.length - 1) {
      const t = len === 0 ? 0 : target / len;
      const a = pts[i]!;
      const b = pts[i + 1]!;
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    target -= len;
  }
  return pts[pts.length - 1]!;
}

function WorkflowNodeCard({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  active,
  accent,
  onSelect,
}: NodeCardProps) {
  const { stroke, soft } = ACCENT_VAR[accent];
  return (
    <g
      onClick={onSelect}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`${title}: ${subtitle}`}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      {active ? (
        <rect
          x={x - 3}
          y={y - 3}
          width={w + 6}
          height={h + 6}
          rx={13}
          fill={soft}
          stroke={stroke}
          strokeOpacity={0.35}
          strokeWidth={1.5}
          style={{ transition: 'opacity 250ms ease' }}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="var(--background)"
        stroke={active ? stroke : 'var(--border-strong)'}
        strokeWidth={active ? 1.75 : 1.15}
        style={{ transition: 'stroke 250ms ease, stroke-width 250ms ease' }}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 5}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={active ? stroke : 'var(--foreground)'}
        fontSize="12.5"
        fontWeight="600"
        className="font-sans select-none"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 13}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--ink-muted)"
        fontSize="10"
        className="font-mono select-none"
      >
        {subtitle}
      </text>
    </g>
  );
}

/**
 * Reusable animated SVG workflow diagram modeled on AuthKitArchitectureDiagram.
 */
export function AnimatedWorkflowDiagram({
  title,
  caption,
  ariaLabel,
  nodes,
  edges,
  viewBoxWidth = 820,
  viewBoxHeight = 220,
  stepDuration = 1500,
}: AnimatedWorkflowDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const [anim, setAnim] = useState({ stepIdx: 0, progress: 0 });
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion || paused || edges.length === 0) return;

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setAnim(prev => {
        const next = prev.progress + dt / stepDuration;
        if (next >= 1) {
          return {
            stepIdx: (prev.stepIdx + 1) % edges.length,
            progress: 0,
          };
        }
        return {
          stepIdx: prev.stepIdx,
          progress: next,
        };
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, paused, edges.length, stepDuration]);

  if (edges.length === 0) return null;

  const safeIdx = anim.stepIdx % edges.length;
  const activeStep = edges[safeIdx]!;
  const activeAccent = ACCENT_VAR[activeStep.accent];
  const [dotX, dotY] = samplePoint(activeStep, prefersReducedMotion ? 0.5 : anim.progress);

  const selectStep = (idx: number) => {
    setAnim({ stepIdx: idx % edges.length, progress: 0.6 });
  };

  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-rule bg-background">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3 sm:px-5">
          <span className="text-xs font-medium text-foreground">{title}</span>
          <div className="flex items-center gap-2">
            <DiagramZoomControls zoom={zoom} onZoomChange={setZoom} />
            <button
              type="button"
              onClick={() => setPaused(p => !p)}
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              title={paused ? 'Play' : 'Pause'}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-rule bg-background text-muted-ink transition-colors hover:border-(--border-strong) hover:text-foreground"
            >
              {paused ? (
                <Play className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto px-3 py-5 sm:px-5 sm:py-6">
          <svg
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            style={{ width: `${zoom * 100}%`, minWidth: `${Math.round(600 * zoom)}px` }}
            className="mx-auto block h-auto"
            role="img"
            aria-label={ariaLabel ?? title}
          >
            <defs>
              <marker
                id={`${uid}-arrow-idle`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--border-strong)" />
              </marker>
              {ACCENT_KEYS.map(key => (
                <marker
                  key={key}
                  id={`${uid}-arrow-${key}`}
                  viewBox="0 0 8 8"
                  refX="7"
                  refY="4"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 7 4 L 0 7 z" fill={ACCENT_VAR[key].stroke} />
                </marker>
              ))}
            </defs>

            {edges.map((edge, idx) => {
              const isActive = idx === safeIdx;
              const stroke = isActive ? ACCENT_VAR[edge.accent].stroke : 'var(--border-strong)';
              const marker = isActive
                ? `url(#${uid}-arrow-${edge.accent})`
                : `url(#${uid}-arrow-idle)`;

              return (
                <path
                  key={edge.id}
                  d={buildPath(edge)}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={isActive ? 1.85 : 1.25}
                  markerEnd={marker}
                />
              );
            })}

            {nodes.map(node => {
              const isActive = node.activeSteps
                ? node.activeSteps.includes(safeIdx)
                : safeIdx === node.stepIndex;
              return (
                <WorkflowNodeCard
                  key={node.id}
                  x={node.x}
                  y={node.y}
                  w={node.w}
                  h={node.h}
                  title={node.title}
                  subtitle={node.subtitle}
                  active={isActive}
                  accent={node.accent}
                  onSelect={() => selectStep(node.stepIndex)}
                />
              );
            })}

            <circle cx={dotX} cy={dotY} r={10} fill={activeAccent.soft} />
            <circle cx={dotX} cy={dotY} r={4.2} fill={activeAccent.stroke} />

            {/* Render edge labels last with a background halo so they are never clipped by nodes */}
            {edges.map((edge, idx) => {
              if (!edge.label) return null;
              const isActive = idx === safeIdx;
              const stroke = isActive ? ACCENT_VAR[edge.accent].stroke : 'var(--ink-muted)';
              const midX = edge.labelX ?? (edge.from[0] + edge.to[0]) / 2;
              const midY = edge.labelY ?? (edge.from[1] + edge.to[1]) / 2 - 14;
              return (
                <text
                  key={`${edge.id}-label`}
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  fill={stroke}
                  stroke="var(--background)"
                  strokeWidth={4}
                  paintOrder="stroke"
                  fontSize="10.2"
                  className="font-mono select-none"
                >
                  {edge.label}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-4 py-3 text-xs sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-foreground"
              style={{
                border: `1.25px solid ${activeAccent.stroke}`,
                backgroundColor: activeAccent.soft,
              }}
            >
              {safeIdx + 1}
            </span>
            <span className="text-muted-ink">{activeStep.detail}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {edges.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Highlight step ${idx + 1}: ${s.label}`}
                onClick={() => selectStep(idx)}
                className="h-1.5 cursor-pointer rounded-full transition-all"
                style={{
                  width: idx === safeIdx ? 18 : 6,
                  backgroundColor:
                    idx === safeIdx ? ACCENT_VAR[s.accent].stroke : 'var(--border-strong)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs leading-relaxed text-subtle">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
