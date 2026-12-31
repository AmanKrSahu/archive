'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { DiagramZoomControls } from '@/components/diagrams/DiagramZoomControls';
import type { SeqStep } from '@/types';

type Mode = 'normal' | 'replay';

const LANES = [
  { x: 100, title: 'Client', subtitle: 'Memory + Cookie' },
  { x: 300, title: 'AuthKit API', subtitle: 'JWT & CSRF check' },
  { x: 510, title: 'Redis', subtitle: 'active_refresh_token' },
  { x: 710, title: 'PostgreSQL', subtitle: 'Session table' },
];

const NORMAL_STEPS: SeqStep[] = [
  {
    label: 'POST /refresh-token',
    sublabel: 'HttpOnly cookie + x-csrf-token',
    from: 0,
    to: 1,
    y: 112,
  },
  { label: 'Check session', sublabel: 'exists & not revoked', from: 1, to: 3, y: 158 },
  { label: 'GET digest', sublabel: 'SHA-256 matches cached hash', from: 1, to: 2, y: 204 },
  {
    label: 'Rotate token hash',
    sublabel: 'Overwrite Redis + extend expiry',
    from: 1,
    to: 2,
    y: 250,
  },
  { label: '200 OK', sublabel: 'New access JWT + rotated cookie', from: 1, to: 0, y: 296 },
];

const REPLAY_STEPS: SeqStep[] = [
  { label: 'POST /refresh-token', sublabel: 'Replayed old cookie', from: 0, to: 1, y: 112 },
  { label: 'Check session', sublabel: 'signature & row still valid', from: 1, to: 3, y: 158 },
  { label: 'GET digest', sublabel: 'SHA-256 mismatch detected!', from: 1, to: 2, y: 204 },
  { label: 'isRevoked = true', sublabel: 'Kill session in PostgreSQL', from: 1, to: 3, y: 250 },
  { label: '401 Revoked', sublabel: 'Purge Redis keys & reject', from: 1, to: 0, y: 296 },
];

/**
 * Interactive animated sequence diagram comparing normal Refresh Token Rotation
 * against replay-attack detection and atomic session revocation.
 */
export function AuthKitRtrSequenceDiagram({ caption }: { caption?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<Mode>('normal');
  const [anim, setAnim] = useState({ stepIdx: 0, progress: 0 });
  const [zoom, setZoom] = useState(1);

  const steps = mode === 'normal' ? NORMAL_STEPS : REPLAY_STEPS;
  const accent = mode === 'normal' ? 'var(--wave-orange)' : 'var(--wave-rose)';
  const accentSoft = mode === 'normal' ? 'var(--wave-orange-soft)' : 'var(--wave-rose-soft)';

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let last = performance.now();
    const stepDuration = 1500;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setAnim(prev => {
        const next = prev.progress + dt / stepDuration;
        if (next >= 1) {
          return {
            stepIdx: (prev.stepIdx + 1) % steps.length,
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
  }, [prefersReducedMotion, steps.length, mode]);

  const stepIdx = anim.stepIdx;
  const active = steps[stepIdx] ?? steps[0]!;
  const startX = LANES[active.from]!.x;
  const endX = LANES[active.to]!.x;
  const dotX = startX + (endX - startX) * (prefersReducedMotion ? 0.5 : anim.progress);
  const dotY = active.y;

  const switchMode = (next: Mode) => {
    setMode(next);
    setAnim({ stepIdx: 0, progress: 0 });
  };

  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-rule bg-background">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3 sm:px-5">
          <span className="text-xs font-medium text-foreground">
            Refresh Token Rotation (RTR) flow
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <DiagramZoomControls zoom={zoom} onZoomChange={setZoom} />
            <div className="inline-flex h-7 items-center gap-1 rounded-full border border-rule bg-background px-1">
              {(['normal', 'replay'] as const).map(item => {
                const selected = mode === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => switchMode(item)}
                    className={`inline-flex h-5 cursor-pointer items-center rounded-full px-2.5 font-mono text-[10.5px] leading-none transition-colors ${
                      selected ? 'text-foreground' : 'text-subtle hover:text-foreground'
                    }`}
                    style={
                      selected
                        ? {
                            backgroundColor:
                              item === 'normal'
                                ? 'var(--wave-orange-soft)'
                                : 'var(--wave-rose-soft)',
                            color: item === 'normal' ? 'var(--wave-orange)' : 'var(--wave-rose)',
                          }
                        : undefined
                    }
                  >
                    {item === 'normal' ? 'Normal' : 'Replay attack'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto px-3 py-5 sm:px-5 sm:py-6">
          <svg
            viewBox="0 0 820 340"
            style={{ width: `${zoom * 100}%`, minWidth: `${Math.round(640 * zoom)}px` }}
            className="mx-auto block h-auto"
            role="img"
            aria-label="Sequence diagram comparing normal refresh token rotation with replay attack revocation"
          >
            <defs>
              <marker
                id="rtr-arrow-idle"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--border-strong)" />
              </marker>
              <marker
                id="rtr-arrow-active"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 7 4 L 0 7 z" fill={accent} />
              </marker>
            </defs>

            {/* Vertical dashed lifelines */}
            {LANES.map(lane => (
              <line
                key={`line-${lane.title}`}
                x1={lane.x}
                y1={70}
                x2={lane.x}
                y2={322}
                stroke="var(--border-rule)"
                strokeWidth={1.25}
                strokeDasharray="4 4"
              />
            ))}

            {/* Lane header boxes */}
            {LANES.map((lane, idx) => {
              const isEndpoint = active.from === idx || active.to === idx;
              return (
                <g key={lane.title}>
                  <rect
                    x={lane.x - 68}
                    y={20}
                    width={136}
                    height={50}
                    rx={10}
                    fill={isEndpoint ? accentSoft : 'var(--background)'}
                    stroke={isEndpoint ? accent : 'var(--border-strong)'}
                    strokeWidth={isEndpoint ? 1.5 : 1.15}
                    style={{ transition: 'stroke 250ms ease, fill 250ms ease' }}
                  />
                  <text
                    x={lane.x}
                    y={41}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={12}
                    fontWeight={600}
                    fill={isEndpoint ? accent : 'var(--foreground)'}
                    className="font-sans"
                  >
                    {lane.title}
                  </text>
                  <text
                    x={lane.x}
                    y={56}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={9.5}
                    fill="var(--ink-muted)"
                    className="font-mono"
                  >
                    {lane.subtitle}
                  </text>
                </g>
              );
            })}

            {/* Sequence step rows */}
            {steps.map((step, idx) => {
              const x1 = LANES[step.from]!.x;
              const x2 = LANES[step.to]!.x;
              const isActive = idx === stepIdx;
              const isPast = idx < stepIdx;
              const dir = x2 > x1 ? 1 : -1;
              const midX = (x1 + x2) / 2;

              return (
                <g
                  key={`${mode}-${idx}`}
                  onClick={() => {
                    setAnim({ stepIdx: idx, progress: 0.5 });
                  }}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={-1}
                >
                  <line
                    x1={x1}
                    y1={step.y}
                    x2={x2 - dir * 5}
                    y2={step.y}
                    stroke={
                      isActive ? accent : isPast ? 'var(--foreground)' : 'var(--border-strong)'
                    }
                    strokeWidth={isActive ? 1.8 : 1.2}
                    strokeOpacity={isPast ? 0.45 : 1}
                    markerEnd={isActive ? 'url(#rtr-arrow-active)' : 'url(#rtr-arrow-idle)'}
                    style={{ transition: 'stroke 220ms ease, stroke-width 220ms ease' }}
                  />

                  {/* Centered step label */}
                  <rect
                    x={midX - 96}
                    y={step.y - 24}
                    width={192}
                    height={19}
                    rx={9.5}
                    fill="var(--background)"
                    stroke={isActive ? accent : 'none'}
                    strokeOpacity={0.35}
                    strokeWidth={1}
                  />
                  <text
                    x={midX}
                    y={step.y - 14}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={10.5}
                    fontWeight={isActive ? 600 : 500}
                    fill={isActive ? accent : 'var(--foreground)'}
                    className="font-mono"
                  >
                    {idx + 1}. {step.label}
                  </text>
                  <text
                    x={midX}
                    y={step.y + 13}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={9.5}
                    fill={isActive ? 'var(--ink-secondary)' : 'var(--ink-muted)'}
                    className="font-sans"
                  >
                    {step.sublabel}
                  </text>
                </g>
              );
            })}

            {/* Animated signal pulse */}
            <circle cx={dotX} cy={dotY} r={9.5} fill={accentSoft} />
            <circle cx={dotX} cy={dotY} r={4} fill={accent} />
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule px-4 py-3 text-xs text-muted-ink sm:px-5">
          <span>
            {mode === 'normal'
              ? 'Each refresh invalidates the previous token digest and rotates a fresh pair.'
              : 'Any digest mismatch revokes the PostgreSQL Session and purges both Redis keys.'}
          </span>
          <span className="font-mono text-[10.5px] text-subtle tabular-nums">
            Step {stepIdx + 1} / {steps.length}
          </span>
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs leading-relaxed text-subtle">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
