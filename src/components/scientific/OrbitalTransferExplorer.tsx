'use client';

import { useState } from 'react';

const MU_EARTH = 398600.4418; // km^3 / s^2
const R_EARTH = 6371; // km

export function OrbitalTransferExplorer() {
  const [alt1, setAlt1] = useState(400); // km (LEO)
  const [alt2, setAlt2] = useState(35786); // km (GEO)

  const r1 = R_EARTH + alt1;
  const r2 = R_EARTH + Math.max(alt2, alt1 + 200);
  const aTransfer = (r1 + r2) / 2;

  const v1 = Math.sqrt(MU_EARTH / r1);
  const v2 = Math.sqrt(MU_EARTH / r2);
  const vPeri = Math.sqrt(MU_EARTH * (2 / r1 - 1 / aTransfer));
  const vApo = Math.sqrt(MU_EARTH * (2 / r2 - 1 / aTransfer));

  const dv1 = Math.abs(vPeri - v1);
  const dv2 = Math.abs(v2 - vApo);
  const totalDv = dv1 + dv2;
  const transferHours = (Math.PI * Math.sqrt(Math.pow(aTransfer, 3) / MU_EARTH)) / 3600;

  // Scaled visual radii for SVG (outer orbit = 88px)
  const r2Px = 86;
  const r1Px = Math.max(22, (r1 / r2) * r2Px);
  const rxTransfer = (r1Px + r2Px) / 2;
  const cFocus = (r2Px - r1Px) / 2;
  const ryTransfer = Math.sqrt(Math.max(100, rxTransfer * rxTransfer - cFocus * cFocus));

  return (
    <div className="my-10 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-background px-4 py-3 text-xs sm:px-5">
        <span className="font-medium text-foreground">Hohmann transfer solver</span>
        <span className="font-mono text-subtle">μ = 398,600.4 km³/s²</span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-5 md:grid-cols-12">
        <div className="flex items-center justify-center rounded-lg bg-background p-3 md:col-span-5">
          <svg
            viewBox="0 0 240 240"
            className="h-56 w-56"
            role="img"
            aria-label="Hohmann elliptical transfer between circular orbits"
          >
            <circle
              cx="120"
              cy="120"
              r={r2Px}
              fill="none"
              stroke="var(--border-strong)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
            <circle
              cx="120"
              cy="120"
              r={r1Px}
              fill="none"
              stroke="var(--ink-secondary)"
              strokeWidth="1.2"
            />
            <ellipse
              cx={120 - cFocus}
              cy="120"
              rx={rxTransfer}
              ry={ryTransfer}
              fill="none"
              stroke="var(--accent-blueprint)"
              strokeWidth="2"
            />
            <circle cx="120" cy="120" r="9" fill="var(--accent-brass)" />
            <circle cx={120 + r1Px} cy="120" r="3.5" fill="var(--accent-blueprint)" />
            <circle cx={120 - r2Px} cy="120" r="3.5" fill="var(--accent-blueprint)" />
            <text x="120" y="226" textAnchor="middle" className="fill-subtle font-mono text-[10px]">
              Perigee burn Δv₁ → Apogee burn Δv₂
            </text>
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-7">
          <div className="space-y-4">
            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="orb-r1">Initial Circular Altitude h₁</label>
                <span>{alt1.toLocaleString()} km</span>
              </div>
              <input
                id="orb-r1"
                type="range"
                min={200}
                max={2000}
                step={50}
                value={alt1}
                onChange={e => setAlt1(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="orb-r2">Target Circular Altitude h₂</label>
                <span>{alt2.toLocaleString()} km</span>
              </div>
              <input
                id="orb-r2"
                type="range"
                min={2500}
                max={42000}
                step={250}
                value={alt2}
                onChange={e => setAlt2(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-rule pt-4 font-mono text-xs sm:grid-cols-3">
            <div>
              <div className="text-subtle">Δv₁ + Δv₂</div>
              <div className="mt-1 text-base font-semibold text-foreground">
                {totalDv.toFixed(3)} km/s
              </div>
            </div>
            <div>
              <div className="text-subtle">Burn 1 / Burn 2</div>
              <div className="mt-1 text-sm font-medium text-foreground">
                {dv1.toFixed(2)} / {dv2.toFixed(2)}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-subtle">Transfer time</div>
              <div className="mt-1 text-base font-semibold text-foreground">
                {transferHours.toFixed(2)} hr
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
