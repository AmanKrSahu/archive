'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CURIOSITY_HORIZONS, PATH_STAGES } from '@/constants';

export function LearningTrajectory() {
  const shouldReduceMotion = useReducedMotion();
  const [activePathIdx, setActivePathIdx] = useState(PATH_STAGES.length - 1);
  const [activeHorizonIdx, setActiveHorizonIdx] = useState(0);

  const activeStage = PATH_STAGES[activePathIdx] ?? PATH_STAGES[0]!;
  const activeHorizon = CURIOSITY_HORIZONS[activeHorizonIdx] ?? CURIOSITY_HORIZONS[0]!;

  const pathPolylinePoints = PATH_STAGES.map(s => `${s.coords.x},${s.coords.y}`).join(' ');
  const activePathPoints = PATH_STAGES.slice(0, activePathIdx + 1)
    .map(s => `${s.coords.x},${s.coords.y}`)
    .join(' ');
  const polylinePoints = CURIOSITY_HORIZONS.map(h => `${h.coords.x},${h.coords.y}`).join(' ');

  return (
    <section className="my-12 overflow-hidden rounded-2xl border border-rule bg-background">
      {/* Header Bar */}
      <div className="border-b border-rule p-5 sm:p-7 lg:p-9">
        <SectionHeader
          bordered={false}
          section="Trajectory"
          title="Background & Curiosity"
          subtitle="What I have practiced along the way and the open directions pulling my curiosity forward."
        />
      </div>

      {/* Dual Animated Columns */}
      <div className="grid grid-cols-1 divide-y divide-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* 01 · What I've studied & practiced */}
        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-9">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-subtle">
                01 · What I&apos;ve studied &amp; practiced
              </p>
              <span className="font-mono text-xs text-subtle">
                {activeStage.index} / {String(PATH_STAGES.length).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              My Learning &amp; Engineering Path
            </h3>

            {/* Symmetric Animated Progression Trace */}
            <div className="mt-4 border-b border-rule pb-3">
              <svg viewBox="0 0 600 76" className="h-16 w-full" fill="none" aria-hidden="true">
                <polyline
                  points={pathPolylinePoints}
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  className="text-foreground"
                />
                <motion.polyline
                  points={activePathPoints}
                  stroke="currentColor"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                  className="text-foreground"
                  initial={false}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />

                {PATH_STAGES.map((stage, idx) => {
                  const active = idx === activePathIdx;
                  const reached = idx <= activePathIdx;
                  return (
                    <g
                      key={stage.index}
                      onClick={() => setActivePathIdx(idx)}
                      className="cursor-pointer"
                    >
                      {active && !shouldReduceMotion ? (
                        <motion.circle
                          cx={stage.coords.x}
                          cy={stage.coords.y}
                          r="11"
                          stroke="currentColor"
                          strokeOpacity="0.4"
                          strokeWidth="1.25"
                          className="text-foreground"
                          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.85, 0.25, 0.85] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      ) : null}
                      <circle
                        cx={stage.coords.x}
                        cy={stage.coords.y}
                        r={active ? 5.5 : 3.5}
                        fill={active ? 'var(--foreground)' : 'var(--background)'}
                        stroke="currentColor"
                        strokeOpacity={reached ? 0.9 : 0.35}
                        strokeWidth={active ? 2 : 1.5}
                        className="text-foreground"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Animated Timeline Spine */}
            <div className="relative mt-2 pl-6">
              <span aria-hidden="true" className="absolute top-3 bottom-3 left-1.75 w-px bg-rule" />

              <div className="divide-y divide-rule">
                {PATH_STAGES.map((stage, idx) => {
                  const active = idx === activePathIdx;
                  return (
                    <button
                      key={stage.index}
                      type="button"
                      onClick={() => setActivePathIdx(idx)}
                      onMouseEnter={() => setActivePathIdx(idx)}
                      className="group relative flex w-full items-center justify-between gap-3 py-3.25 text-left transition-colors"
                    >
                      {/* Animated Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -left-5.5 flex h-3 w-3 -translate-y-1/2 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? 'border-foreground bg-foreground'
                            : 'border-(--border-strong) bg-background group-hover:border-foreground'
                        }`}
                      >
                        {active && !shouldReduceMotion ? (
                          <motion.span
                            key="about-path-pulse"
                            layoutId="about-path-pulse"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="h-5 w-5 shrink-0 rounded-full border border-foreground/35"
                          />
                        ) : null}
                      </span>

                      <span
                        className={`flex min-w-0 items-baseline gap-2.5 transition-transform duration-200 ${
                          active ? 'translate-x-1' : 'group-hover:translate-x-0.5'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs ${
                            active ? 'text-foreground' : 'text-subtle'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span
                          className={`truncate text-[13px] font-medium ${
                            active
                              ? 'text-foreground'
                              : 'text-muted-ink group-hover:text-foreground'
                          }`}
                        >
                          {stage.title}
                        </span>
                      </span>

                      <span
                        className={`shrink-0 font-mono text-[11px] transition-colors ${
                          active ? 'text-foreground' : 'text-subtle'
                        }`}
                      >
                        {stage.phase}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Animated Stage Detail Readout */}
          <div className="mt-6 min-h-17 border-t border-rule pt-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeStage.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="text-[13px] leading-relaxed text-muted-ink"
              >
                {activeStage.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* 02 · Where curiosity is pulling me */}
        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-9">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-subtle">02 · Where curiosity is pulling me</p>
              <span className="font-mono text-xs text-subtle">
                {activeHorizon.index} / {String(CURIOSITY_HORIZONS.length).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Topics I&apos;m Excited to Explore
            </h3>

            {/* Unboxed Minimalist Animated SVG Trajectory Trace */}
            <div className="mt-4 border-b border-rule pb-3">
              <svg viewBox="0 0 600 76" className="h-16 w-full" fill="none" aria-hidden="true">
                <motion.polyline
                  points={polylinePoints}
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  className="text-foreground"
                  initial={shouldReduceMotion ? false : { pathLength: 0.25 }}
                  animate={
                    shouldReduceMotion
                      ? { pathLength: 1 }
                      : {
                          pathLength: 1,
                          strokeDashoffset: [0, -28],
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : {
                          pathLength: { duration: 0.9, ease: 'easeOut' },
                          strokeDashoffset: { duration: 3, repeat: Infinity, ease: 'linear' },
                        }
                  }
                />

                {CURIOSITY_HORIZONS.map((horizon, idx) => {
                  const selected = idx === activeHorizonIdx;
                  return (
                    <g
                      key={horizon.index}
                      onClick={() => setActiveHorizonIdx(idx)}
                      className="cursor-pointer"
                    >
                      {selected && !shouldReduceMotion ? (
                        <motion.circle
                          cx={horizon.coords.x}
                          cy={horizon.coords.y}
                          r="11"
                          stroke={horizon.diagramColor}
                          strokeWidth="1.25"
                          initial={{ scale: 0.7, opacity: 0.9 }}
                          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.85, 0.25, 0.85] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      ) : null}
                      <circle
                        cx={horizon.coords.x}
                        cy={horizon.coords.y}
                        r={selected ? 5.5 : 3.5}
                        fill="var(--background)"
                        stroke={horizon.diagramColor}
                        strokeWidth={selected ? 2 : 1.5}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Minimal Box-Free Interactive Horizon Index */}
            <div className="mt-2 divide-y divide-rule">
              {CURIOSITY_HORIZONS.map((horizon, idx) => {
                const selected = idx === activeHorizonIdx;
                return (
                  <button
                    key={horizon.index}
                    type="button"
                    onClick={() => setActiveHorizonIdx(idx)}
                    onMouseEnter={() => setActiveHorizonIdx(idx)}
                    className="group relative flex w-full items-center justify-between gap-3 py-2 text-left transition-colors"
                  >
                    <span
                      className={`flex min-w-0 items-center gap-3 transition-transform duration-200 ${
                        selected ? 'translate-x-1' : 'group-hover:translate-x-0.5'
                      }`}
                    >
                      <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                        {selected && !shouldReduceMotion ? (
                          <motion.span
                            key="active-horizon-dot"
                            layoutId="about-horizon-dot"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="h-2 w-2 rounded-full bg-foreground"
                          />
                        ) : (
                          <span
                            key="idle-horizon-dot"
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              selected
                                ? 'bg-foreground'
                                : 'bg-(--border-strong) group-hover:bg-foreground'
                            }`}
                          />
                        )}
                      </span>
                      <span
                        className={`truncate text-[13px] font-medium ${
                          selected
                            ? 'text-foreground'
                            : 'text-muted-ink group-hover:text-foreground'
                        }`}
                      >
                        {horizon.title}
                      </span>
                    </span>

                    <span
                      className={`shrink-0 font-mono text-[11px] transition-colors ${
                        selected ? 'text-foreground' : 'text-subtle'
                      }`}
                    >
                      {horizon.index}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Curiosity Readout */}
          <div className="mt-6 min-h-17 border-t border-rule pt-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeHorizon.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="text-[13px] leading-relaxed text-muted-ink"
              >
                <span className="font-medium text-foreground">{activeHorizon.title} — </span>
                {activeHorizon.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
