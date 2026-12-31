'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { DiagramZoomControls } from '@/components/diagrams/DiagramZoomControls';
import type { NodeCardProps, StepMeta } from '@/types';

const STEPS: StepMeta[] = [
  {
    id: 'ingress',
    label: 'HTTPS',
    detail: 'Client connects over TLS 1.2/1.3 to the Nginx gateway.',
    accent: 'orange',
    from: [92, 192],
    to: [148, 192],
  },
  {
    id: 'gate',
    label: 'Clean IP',
    detail:
      'Nginx strips spoofable proxy headers before middleware checks Origin, CSRF & rate limits.',
    accent: 'violet',
    from: [262, 192],
    to: [314, 192],
  },
  {
    id: 'services',
    label: 'Verified',
    detail: 'Validated requests enter Express 5 controllers and domain services.',
    accent: 'orange',
    from: [436, 192],
    to: [488, 192],
  },
  {
    id: 'postgres',
    label: 'Persist',
    detail: 'Users, sessions, OIDC clients, authenticators, and audit logs persist in PostgreSQL.',
    accent: 'orange',
    from: [554, 152],
    via: [[554, 92]],
    to: [644, 92],
  },
  {
    id: 'redis',
    label: 'RTR & TTL',
    detail:
      'Redis stores SHA-256 refresh digests, OIDC grants, lockouts, and single-use challenges.',
    accent: 'rose',
    from: [614, 192],
    to: [644, 192],
  },
  {
    id: 'webhooks',
    label: 'Signed POST',
    detail: 'WebhookQueueWorker verifies SSRF/DNS safety and sends dual-HMAC signed events.',
    accent: 'lime',
    from: [554, 232],
    via: [[554, 292]],
    to: [644, 292],
  },
];

const ACCENT_VAR = {
  orange: { stroke: 'var(--wave-orange)', soft: 'var(--wave-orange-soft)' },
  violet: { stroke: 'var(--wave-violet)', soft: 'var(--wave-violet-soft)' },
  rose: { stroke: 'var(--wave-rose)', soft: 'var(--wave-rose-soft)' },
  lime: { stroke: 'var(--wave-lime)', soft: 'var(--wave-lime-soft)' },
  gold: { stroke: 'var(--wave-gold)', soft: 'var(--wave-gold-soft)' },
} as const;

function buildPath(step: StepMeta): string {
  const pts: [number, number][] = [step.from, ...(step.via ?? []), step.to];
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

function samplePoint(step: StepMeta, progress: number): [number, number] {
  const pts: [number, number][] = [step.from, ...(step.via ?? []), step.to];
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1]![0] - pts[i]![0], pts[i + 1]![1] - pts[i]![1]);
    segLengths.push(len);
    total += len;
  }
  let target = progress * total;
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i]!;
    if (target <= segLen || i === segLengths.length - 1) {
      const ratio = segLen === 0 ? 1 : Math.min(1, Math.max(0, target / segLen));
      return [
        pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * ratio,
        pts[i]![1] + (pts[i + 1]![1] - pts[i]![1]) * ratio,
      ];
    }
    target -= segLen;
  }
  return step.to;
}

function NodeCard({ x, y, w, h, title, subtitle, active, accent, onSelect }: NodeCardProps) {
  const color = ACCENT_VAR[accent];
  return (
    <g onClick={onSelect} className="cursor-pointer" role="button" tabIndex={-1}>
      {active ? (
        <rect
          x={x - 3}
          y={y - 3}
          width={w + 6}
          height={h + 6}
          rx={13}
          fill={color.soft}
          stroke={color.stroke}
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
        stroke={active ? color.stroke : 'var(--border-strong)'}
        strokeWidth={active ? 1.75 : 1.15}
        style={{ transition: 'stroke 250ms ease, stroke-width 250ms ease' }}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 5}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12.5}
        fontWeight={600}
        fill={active ? color.stroke : 'var(--foreground)'}
        className="font-sans select-none"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 12}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={10}
        fill="var(--ink-muted)"
        className="font-sans select-none"
      >
        {subtitle}
      </text>
    </g>
  );
}

/**
 * Animated swimlane architecture diagram for AuthKit trust boundaries and data flow.
 */
export function AuthKitArchitectureDiagram({ caption }: { caption?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [anim, setAnim] = useState({ stepIdx: 0, progress: 0 });
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;

    let rafId = 0;
    let last = performance.now();
    const stepDuration = 1450;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setAnim(prev => {
        const next = prev.progress + dt / stepDuration;
        if (next >= 1) {
          return {
            stepIdx: (prev.stepIdx + 1) % STEPS.length,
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
  }, [prefersReducedMotion, paused]);

  const stepIdx = anim.stepIdx;
  const activeStep = STEPS[stepIdx]!;
  const activeAccent = ACCENT_VAR[activeStep.accent];
  const [dotX, dotY] = samplePoint(activeStep, prefersReducedMotion ? 0.5 : anim.progress);

  const selectStep = (idx: number) => {
    setAnim({ stepIdx: idx, progress: 0.6 });
  };

  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-rule bg-background">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3 sm:px-5">
          <span className="text-xs font-medium text-foreground">
            Trust boundaries &amp; request path
          </span>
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
            viewBox="0 0 820 356"
            style={{ width: `${zoom * 100}%`, minWidth: `${Math.round(640 * zoom)}px` }}
            className="mx-auto block h-auto"
            role="img"
            aria-label="AuthKit architecture showing Client, Nginx TLS Gateway, Defensive Middleware, Express 5 Services, PostgreSQL, Redis, and Webhook Worker"
          >
            <defs>
              <marker
                id="ak-arrow-idle"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--border-strong)" />
              </marker>
              {(['orange', 'violet', 'rose', 'lime'] as const).map(key => (
                <marker
                  key={key}
                  id={`ak-arrow-${key}`}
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

            {/* Swimlane 1: Edge */}
            <rect
              x={124}
              y={22}
              width={158}
              height={310}
              rx={14}
              fill="none"
              stroke="var(--border-rule)"
              strokeDasharray="4 4"
            />
            <text
              x={203}
              y={44}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={600}
              fill="var(--ink-muted)"
              className="font-sans"
            >
              Ingress &amp; edge
            </text>

            {/* Swimlane 2: Core */}
            <rect
              x={298}
              y={22}
              width={326}
              height={310}
              rx={14}
              fill="none"
              stroke="var(--border-rule)"
              strokeDasharray="4 4"
            />
            <text
              x={461}
              y={44}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={600}
              fill="var(--ink-muted)"
              className="font-sans"
            >
              AuthKit core
            </text>

            {/* Swimlane 3: State & Outbound */}
            <rect
              x={632}
              y={22}
              width={176}
              height={310}
              rx={14}
              fill="none"
              stroke="var(--border-rule)"
              strokeDasharray="4 4"
            />
            <text
              x={720}
              y={44}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={600}
              fill="var(--ink-muted)"
              className="font-sans"
            >
              State &amp; outbound
            </text>

            {/* Connectors */}
            {STEPS.map((step, idx) => {
              const isActive = idx === stepIdx;
              const color = ACCENT_VAR[step.accent];
              return (
                <path
                  key={step.id}
                  d={buildPath(step)}
                  fill="none"
                  stroke={isActive ? color.stroke : 'var(--border-strong)'}
                  strokeWidth={isActive ? 1.8 : 1.2}
                  markerEnd={isActive ? `url(#ak-arrow-${step.accent})` : 'url(#ak-arrow-idle)'}
                  style={{ transition: 'stroke 250ms ease, stroke-width 250ms ease' }}
                />
              );
            })}

            {/* Connector labels */}
            <text
              x={118}
              y={180}
              textAnchor="middle"
              fontSize={9.5}
              fill={stepIdx === 0 ? ACCENT_VAR.orange.stroke : 'var(--ink-muted)'}
              className="font-mono"
            >
              TLS
            </text>
            <text
              x={288}
              y={180}
              textAnchor="middle"
              fontSize={9.5}
              fill={stepIdx === 1 ? ACCENT_VAR.violet.stroke : 'var(--ink-muted)'}
              className="font-mono"
            >
              IP
            </text>
            <text
              x={462}
              y={180}
              textAnchor="middle"
              fontSize={9.5}
              fill={stepIdx === 2 ? ACCENT_VAR.orange.stroke : 'var(--ink-muted)'}
              className="font-mono"
            >
              OK
            </text>
            <text
              x={593}
              y={82}
              textAnchor="middle"
              fontSize={9.5}
              fill={stepIdx === 3 ? ACCENT_VAR.orange.stroke : 'var(--ink-muted)'}
              className="font-mono"
            >
              Prisma
            </text>
            <text
              x={593}
              y={308}
              textAnchor="middle"
              fontSize={9.5}
              fill={stepIdx === 5 ? ACCENT_VAR.lime.stroke : 'var(--ink-muted)'}
              className="font-mono"
            >
              Event
            </text>

            {/* Client silhouette node */}
            <g onClick={() => selectStep(0)} className="cursor-pointer" role="button" tabIndex={-1}>
              <circle
                cx={56}
                cy={178}
                r={13}
                fill="none"
                stroke={stepIdx === 0 ? ACCENT_VAR.orange.stroke : 'var(--foreground)'}
                strokeWidth={1.6}
              />
              <path
                d="M 35 212 C 35 198, 77 198, 77 212"
                fill="none"
                stroke={stepIdx === 0 ? ACCENT_VAR.orange.stroke : 'var(--foreground)'}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
              <text
                x={56}
                y={230}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="var(--foreground)"
                className="font-sans"
              >
                Client
              </text>
              <text
                x={56}
                y={244}
                textAnchor="middle"
                fontSize={9.5}
                fill="var(--ink-muted)"
                className="font-sans"
              >
                Web / OIDC
              </text>
            </g>

            {/* Node cards */}
            <NodeCard
              x={148}
              y={156}
              w={114}
              h={72}
              title="Nginx Gateway"
              subtitle="TLS & clean headers"
              active={stepIdx === 0 || stepIdx === 1}
              accent="orange"
              onSelect={() => selectStep(0)}
            />
            <NodeCard
              x={314}
              y={156}
              w={122}
              h={72}
              title="Security Gate"
              subtitle="Origin · CSRF · Limits"
              active={stepIdx === 1 || stepIdx === 2}
              accent="violet"
              onSelect={() => selectStep(1)}
            />
            <NodeCard
              x={488}
              y={152}
              w={126}
              h={80}
              title="Express 5 Core"
              subtitle="Auth · OIDC · MFA"
              active={stepIdx === 2 || stepIdx === 3 || stepIdx === 4 || stepIdx === 5}
              accent="orange"
              onSelect={() => selectStep(2)}
            />
            <NodeCard
              x={644}
              y={60}
              w={152}
              h={64}
              title="PostgreSQL"
              subtitle="Prisma ORM · 8 models"
              active={stepIdx === 3}
              accent="orange"
              onSelect={() => selectStep(3)}
            />
            <NodeCard
              x={644}
              y={160}
              w={152}
              h={64}
              title="Redis Store"
              subtitle="RTR hashes · OIDC · Lock"
              active={stepIdx === 4}
              accent="rose"
              onSelect={() => selectStep(4)}
            />
            <NodeCard
              x={644}
              y={260}
              w={152}
              h={64}
              title="Webhook Worker"
              subtitle="SSRF guard · Dual-HMAC"
              active={stepIdx === 5}
              accent="lime"
              onSelect={() => selectStep(5)}
            />

            {/* Animated traveling signal dot with soft halo */}
            <circle cx={dotX} cy={dotY} r={10} fill={activeAccent.soft} />
            <circle cx={dotX} cy={dotY} r={4.2} fill={activeAccent.stroke} />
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
              {stepIdx + 1}
            </span>
            <span className="text-muted-ink">{activeStep.detail}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Highlight step ${idx + 1}: ${s.label}`}
                onClick={() => selectStep(idx)}
                className="h-1.5 cursor-pointer rounded-full transition-all"
                style={{
                  width: idx === stepIdx ? 18 : 6,
                  backgroundColor:
                    idx === stepIdx ? ACCENT_VAR[s.accent].stroke : 'var(--border-strong)',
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
