'use client';

import { useState } from 'react';

export function QubitExplorer() {
  const [thetaDeg, setThetaDeg] = useState(60);
  const [phiDeg, setPhiDeg] = useState(45);

  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;

  const alpha = Math.cos(theta / 2);
  const betaMag = Math.sin(theta / 2);
  const betaRe = betaMag * Math.cos(phi);
  const betaIm = betaMag * Math.sin(phi);

  const p0 = alpha * alpha;
  const p1 = betaMag * betaMag;

  // 2D orthographic projection of the Bloch vector (x, y, z)
  const bx = Math.sin(theta) * Math.cos(phi);
  const by = Math.sin(theta) * Math.sin(phi);
  const bz = Math.cos(theta);

  const projX = 120 + bx * 72 + by * 28;
  const projY = 120 - bz * 76 + by * 18;

  return (
    <div className="my-10 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-background px-4 py-3 text-xs sm:px-5">
        <span className="font-medium text-foreground">Bloch state vector</span>
        <span className="font-mono text-subtle">|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩</span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-5 md:grid-cols-12">
        <div className="flex items-center justify-center rounded-lg bg-background p-2 md:col-span-5">
          <svg
            viewBox="0 0 240 240"
            className="h-56 w-56"
            role="img"
            aria-label="Bloch sphere projection of qubit state vector"
          >
            <circle
              cx="120"
              cy="120"
              r="76"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            <ellipse
              cx="120"
              cy="120"
              rx="76"
              ry="22"
              fill="none"
              stroke="var(--border-strong)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line x1="120" y1="30" x2="120" y2="210" stroke="var(--border-rule)" strokeWidth="1" />
            <line x1="34" y1="120" x2="206" y2="120" stroke="var(--border-rule)" strokeWidth="1" />
            <text
              x="120"
              y="22"
              textAnchor="middle"
              className="fill-muted-ink font-mono text-[11px]"
            >
              |0⟩
            </text>
            <text
              x="120"
              y="227"
              textAnchor="middle"
              className="fill-muted-ink font-mono text-[11px]"
            >
              |1⟩
            </text>
            <text x="212" y="124" className="fill-subtle font-mono text-[10px]">
              |+⟩
            </text>
            <line
              x1="120"
              y1="120"
              x2={projX}
              y2={projY}
              stroke="var(--accent-blueprint)"
              strokeWidth="2.5"
            />
            <circle cx={projX} cy={projY} r="5" fill="var(--accent-blueprint)" />
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-7">
          <div className="space-y-4">
            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="qubit-theta">Polar Angle θ (Superposition)</label>
                <span>{thetaDeg}°</span>
              </div>
              <input
                id="qubit-theta"
                type="range"
                min={0}
                max={180}
                value={thetaDeg}
                onChange={e => setThetaDeg(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="qubit-phi">Azimuthal Phase φ</label>
                <span>{phiDeg}°</span>
              </div>
              <input
                id="qubit-phi"
                type="range"
                min={0}
                max={360}
                value={phiDeg}
                onChange={e => setPhiDeg(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-rule pt-4">
            <div className="overflow-x-auto font-mono text-xs text-ink wrap-break-word">
              |ψ⟩ = {alpha.toFixed(3)}|0⟩ + ({betaRe.toFixed(3)} {betaIm >= 0 ? '+' : '-'}{' '}
              {Math.abs(betaIm).toFixed(3)}i)|1⟩
            </div>
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <div className="text-subtle">P(|0⟩) = |α|²</div>
                <div className="mt-1 text-base font-semibold text-foreground">
                  {(p0 * 100).toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-subtle">P(|1⟩) = |β|²</div>
                <div className="mt-1 text-base font-semibold text-foreground">
                  {(p1 * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
