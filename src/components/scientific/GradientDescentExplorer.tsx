'use client';

import { useMemo, useState } from 'react';

export function GradientDescentExplorer() {
  const [lr, setLr] = useState(0.22);
  const [steps, setSteps] = useState(14);

  // Convex-nonconvex test landscape: L(w) = 0.35 * w^2 + 0.45 * sin(2.4 * w)
  const trajectory = useMemo(() => {
    const pts: Array<{ step: number; w: number; loss: number }> = [];
    let w = -2.6;
    for (let i = 0; i <= steps; i++) {
      const loss = 0.35 * w * w + 0.45 * Math.sin(2.4 * w) + 0.5;
      pts.push({ step: i, w, loss });
      const grad = 0.7 * w + 0.45 * 2.4 * Math.cos(2.4 * w);
      w = Math.max(-3.2, Math.min(3.2, w - lr * grad));
    }
    return pts;
  }, [lr, steps]);

  const curvePath = useMemo(() => {
    const d: string[] = [];
    for (let px = 0; px <= 100; px++) {
      const w = -3 + (px / 100) * 6;
      const loss = 0.35 * w * w + 0.45 * Math.sin(2.4 * w) + 0.5;
      const x = 20 + ((w + 3) / 6) * 280;
      const y = 148 - (loss / 4.2) * 120;
      d.push(`${px === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return d.join(' ');
  }, []);

  const finalPoint = trajectory[trajectory.length - 1]!;

  return (
    <div className="my-10 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-background px-4 py-3 text-xs sm:px-5">
        <span className="font-medium text-foreground">Gradient dynamics</span>
        <span className="font-mono text-subtle">wₜ₊₁ = wₜ − η ∇L(wₜ)</span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-5 md:grid-cols-12">
        <div className="rounded-lg bg-background p-2 md:col-span-7">
          <svg
            viewBox="0 0 320 170"
            className="h-48 w-full"
            role="img"
            aria-label="Gradient descent optimization trajectory on loss curve"
          >
            <line
              x1="20"
              y1="148"
              x2="300"
              y2="148"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            <path d={curvePath} fill="none" stroke="var(--ink-secondary)" strokeWidth="1.5" />
            {trajectory.map((pt, idx) => {
              const x = 20 + ((pt.w + 3) / 6) * 280;
              const y = 148 - (pt.loss / 4.2) * 120;
              const next = trajectory[idx + 1];
              const nx = next ? 20 + ((next.w + 3) / 6) * 280 : x;
              const ny = next ? 148 - (next.loss / 4.2) * 120 : y;
              return (
                <g key={pt.step}>
                  {next ? (
                    <line
                      x1={x}
                      y1={y}
                      x2={nx}
                      y2={ny}
                      stroke="var(--accent-blueprint)"
                      strokeWidth="1.3"
                      strokeDasharray="2 2"
                    />
                  ) : null}
                  <circle
                    cx={x}
                    cy={y}
                    r={idx === trajectory.length - 1 ? 4.5 : 2.5}
                    fill={
                      idx === trajectory.length - 1
                        ? 'var(--accent-brass)'
                        : 'var(--accent-blueprint)'
                    }
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-5">
          <div className="space-y-4">
            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="gd-lr">Learning Rate η</label>
                <span>{lr.toFixed(2)}</span>
              </div>
              <input
                id="gd-lr"
                type="range"
                min={0.04}
                max={0.65}
                step={0.02}
                value={lr}
                onChange={e => setLr(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="gd-steps">Iterations</label>
                <span>{steps}</span>
              </div>
              <input
                id="gd-steps"
                type="range"
                min={4}
                max={30}
                step={1}
                value={steps}
                onChange={e => setSteps(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-rule pt-4 font-mono text-xs">
            <div>
              <div className="text-subtle">Final w</div>
              <div className="mt-1 text-base font-semibold text-foreground">
                {finalPoint.w.toFixed(3)}
              </div>
            </div>
            <div>
              <div className="text-subtle">L(w)</div>
              <div className="mt-1 text-base font-semibold text-foreground">
                {finalPoint.loss.toFixed(3)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
