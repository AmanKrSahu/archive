'use client';

import { useMemo, useState } from 'react';

export function NeuralSpikeExplorer() {
  const [inputCurrent, setInputCurrent] = useState(1.45);
  const [tauMs, setTauMs] = useState(20);

  const trace = useMemo(() => {
    const dt = 1; // 1 ms step
    const duration = 120;
    const vRest = -70;
    const vThresh = -55;
    const vReset = -75;
    const resistance = 15;

    let v = vRest;
    let spikes = 0;
    const points: Array<{ t: number; v: number }> = [];

    for (let t = 0; t <= duration; t += dt) {
      const dv = (-(v - vRest) + resistance * inputCurrent) * (dt / tauMs);
      v += dv;
      if (v >= vThresh) {
        spikes += 1;
        points.push({ t, v: -20 });
        v = vReset;
      } else {
        points.push({ t, v });
      }
    }

    return { points, spikes };
  }, [inputCurrent, tauMs]);

  const pathD = trace.points
    .map((pt, idx) => {
      const x = 18 + (pt.t / 120) * 284;
      const y = 142 - ((pt.v + 80) / 70) * 118;
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const threshY = 142 - ((-55 + 80) / 70) * 118;

  return (
    <div className="my-10 overflow-hidden rounded-xl border border-rule bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-background px-4 py-3 text-xs sm:px-5">
        <span className="font-medium text-foreground">Leaky integrate-and-fire neuron</span>
        <span className="font-mono text-subtle">τₘ dV/dt = −(V − V_rest) + R·I</span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-5 md:grid-cols-12">
        <div className="rounded-lg bg-background p-2 md:col-span-7">
          <svg
            viewBox="0 0 320 164"
            className="h-44 w-full"
            role="img"
            aria-label="Membrane potential trace showing action potential spikes"
          >
            <line
              x1="18"
              y1={threshY}
              x2="302"
              y2={threshY}
              stroke="var(--accent-brass)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <text x="22" y={threshY - 5} className="fill-brass font-mono text-[9px]">
              V_th = -55 mV
            </text>
            <path d={pathD} fill="none" stroke="var(--accent-blueprint)" strokeWidth="1.6" />
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-5">
          <div className="space-y-4">
            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="lif-curr">Input Current I (nA)</label>
                <span>{inputCurrent.toFixed(2)} nA</span>
              </div>
              <input
                id="lif-curr"
                type="range"
                min={0.5}
                max={2.6}
                step={0.05}
                value={inputCurrent}
                onChange={e => setInputCurrent(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-xs text-muted-ink">
                <label htmlFor="lif-tau">Membrane Time Constant τₘ</label>
                <span>{tauMs} ms</span>
              </div>
              <input
                id="lif-tau"
                type="range"
                min={8}
                max={40}
                step={2}
                value={tauMs}
                onChange={e => setTauMs(Number(e.target.value))}
                className="w-full accent-blueprint"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-rule pt-4 font-mono text-xs">
            <div>
              <div className="text-subtle">Spikes (120 ms)</div>
              <div className="mt-1 text-base font-semibold text-foreground">{trace.spikes}</div>
            </div>
            <div>
              <div className="text-subtle">Firing rate</div>
              <div className="mt-1 text-base font-semibold text-foreground">
                {(trace.spikes / 0.12).toFixed(1)} Hz
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
