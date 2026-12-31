'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import { ProjectInteractivePreview } from '@/components/home/ProjectInteractivePreview';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { getDomainById } from '@/lib/content/taxonomy';
import type { SelectedWorkSectionProps, TechMeta } from '@/types';

function getTechMeta(tech: string): TechMeta {
  const key = tech.toLowerCase();
  if (key.includes('python')) {
    return { layer: 'Core', note: 'Core logic, numerical solvers, and prototyping' };
  }
  if (key.includes('numpy') || key.includes('scipy') || key.includes('pytorch')) {
    return { layer: 'Compute', note: 'Vectorized array math and tensor operations' };
  }
  if (key.includes('typescript') || key.includes('next') || key.includes('react')) {
    return { layer: 'Interface', note: 'Typed UI components and interactive controls' };
  }
  if (key.includes('wasm') || key.includes('webassembly') || key.includes('rust')) {
    return { layer: 'Runtime', note: 'High-speed client-side execution layer' };
  }
  if (key.includes('katex') || key.includes('latex')) {
    return { layer: 'Notation', note: 'Mathematical typesetting and equation rendering' };
  }
  if (key.includes('three') || key.includes('webgl') || key.includes('d3')) {
    return { layer: 'Visual', note: 'Real-time canvas and geometric rendering' };
  }
  return { layer: 'Tooling', note: 'Supporting library and runtime dependency' };
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'schematic' | 'architecture'>('schematic');
  const [activeTechIndex, setActiveTechIndex] = useState(0);

  if (projects.length === 0) return null;

  const current = projects[selectedIndex] ?? projects[0]!;
  const domain = getDomainById(current.domain);
  const activeTech = current.technologies[activeTechIndex] ?? current.technologies[0] ?? '';
  const activeTechMeta = getTechMeta(activeTech);

  function step(delta: number) {
    setSelectedIndex(idx => (idx + delta + projects.length) % projects.length);
    setActiveTechIndex(0);
  }

  return (
    <section
      id="selected-work"
      className="border-y border-rule bg-background py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-350 px-4 sm:px-6 lg:px-10">
        <SectionHeader
          section="Projects"
          title="What I'm working on"
          subtitle="Experiments and small simulation tools I am building as I learn."
        />

        {/* Mobile & Tablet Compact Project Switcher */}
        {projects.length > 1 ? (
          <div
            role="tablist"
            aria-label="Select project"
            className={`mt-8 grid divide-x divide-rule overflow-hidden rounded-xl border border-rule bg-background lg:hidden ${
              projects.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {projects.map((project, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={`tab-${project.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedIndex(idx);
                    setActiveTechIndex(0);
                  }}
                  className="relative flex min-w-0 flex-col items-start gap-0.5 bg-background px-3 py-2.5 text-left transition-colors sm:px-4"
                >
                  <span
                    className={`font-mono text-[10px] ${active ? 'text-foreground' : 'text-subtle'}`}
                  >
                    {project.code}
                  </span>
                  <span
                    className={`w-full truncate text-xs font-medium ${
                      active ? 'text-foreground' : 'text-muted-ink'
                    }`}
                  >
                    {project.title}
                  </span>
                  {active ? (
                    <span
                      key={`mobile-active-bar-${project.slug}`}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Desktop Horizontal Project Selector Strip */}
        {projects.length > 1 ? (
          <div className="no-scrollbar mt-10 hidden overflow-x-auto pb-1 lg:block">
            <div
              className={`grid min-w-170 overflow-hidden rounded-xl border border-rule bg-background ${
                projects.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              {projects.map((project, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(idx);
                      setActiveTechIndex(0);
                    }}
                    className="group relative flex flex-col justify-between border-r border-rule bg-background p-5 text-left transition-colors last:border-r-0"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className={active ? 'text-foreground' : 'text-subtle'}>
                        {project.code}
                      </span>
                      <span className="text-subtle">{project.year}</span>
                    </div>

                    <div className="my-4 h-24 w-full">
                      <ProjectInteractivePreview schematicId={project.schematicId} compact />
                    </div>

                    <div className="border-t border-rule pt-3">
                      <div
                        className={`font-medium transition-colors ${
                          active ? 'text-foreground' : 'text-muted-ink group-hover:text-foreground'
                        }`}
                      >
                        {project.title}
                      </div>
                      <div className="mt-0.5 text-xs text-subtle">{project.category}</div>
                    </div>

                    {active ? (
                      <span
                        key={`active-bar-${project.slug}`}
                        className="absolute inset-x-0 top-0 h-0.5 bg-foreground"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Active Project Interactive Workbench */}
        <div
          className={`overflow-hidden rounded-xl border border-rule bg-background ${
            projects.length > 1 ? 'mt-4 lg:mt-6' : 'mt-10'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            {/* Project Identity: 1st on mobile, top of right column on desktop */}
            <div className="order-1 min-w-0 border-b border-rule bg-background p-4 sm:p-6 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:border-b-0 lg:px-8 lg:pt-8 lg:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-subtle">
                  No. {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')} · {current.status}
                </span>
                <span className="rounded-full border border-rule bg-background px-3 py-0.5 text-xs font-medium text-muted-ink">
                  {current.category}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[13px] text-muted-ink">{current.subtitle}</p>
            </div>

            {/* Live Simulation / Stack Plate: 2nd on mobile, full left column on desktop */}
            <div className="order-2 flex min-w-0 flex-col border-b border-rule bg-background p-4 sm:p-6 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:border-r lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-foreground">
                  {current.code} · {viewMode === 'schematic' ? 'Live simulation' : 'Stack'}
                </span>
                <div className="inline-flex h-9 items-center overflow-hidden rounded-full border border-rule bg-background p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('schematic')}
                    className={`inline-flex h-full items-center rounded-full px-3 text-xs font-medium transition-colors ${
                      viewMode === 'schematic'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-ink hover:text-foreground'
                    }`}
                  >
                    Simulation
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('architecture')}
                    className={`inline-flex h-full items-center rounded-full px-3 text-xs font-medium transition-colors ${
                      viewMode === 'architecture'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-ink hover:text-foreground'
                    }`}
                  >
                    Stack
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-xl border border-rule bg-background sm:mt-6">
                {viewMode === 'schematic' ? (
                  <div key="schematic" className="flex flex-1 flex-col">
                    <div className="min-h-52.5 flex-1 bg-dots sm:min-h-60 lg:min-h-65">
                      <ProjectInteractivePreview
                        key={current.schematicId}
                        schematicId={current.schematicId}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-rule px-4 py-2.5 text-xs text-muted-ink">
                      <span>Domain: {domain.title}</span>
                      <span className="font-mono text-[11px] text-subtle">{current.status}</span>
                    </div>
                  </div>
                ) : (
                  <div key="architecture" className="flex flex-1 flex-col bg-background">
                    <div className="flex shrink-0 items-center justify-between border-b border-rule px-4 py-2.5 text-xs text-subtle">
                      <span>Architecture &amp; tools</span>
                      <span className="font-mono">{current.technologies.length} layers</span>
                    </div>
                    <div className="grid flex-1 auto-rows-fr divide-y divide-rule">
                      {current.technologies.map((tech, idx) => {
                        const meta = getTechMeta(tech);
                        const selected = idx === activeTechIndex;
                        return (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => setActiveTechIndex(idx)}
                            onMouseEnter={() => setActiveTechIndex(idx)}
                            className="relative flex w-full items-center justify-between gap-3 bg-background px-4 py-2.5 text-left transition-colors"
                          >
                            {selected ? (
                              <span
                                key="active-tech-bar"
                                className="absolute inset-y-0 left-0 w-0.5 bg-foreground"
                              />
                            ) : null}
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={`shrink-0 font-mono text-xs ${
                                  selected ? 'text-foreground' : 'text-subtle'
                                }`}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span
                                className={`truncate text-sm font-medium ${
                                  selected ? 'text-foreground' : 'text-muted-ink'
                                }`}
                              >
                                {tech}
                              </span>
                            </span>
                            <span
                              className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                                selected
                                  ? 'border-foreground text-foreground'
                                  : 'border-rule text-subtle'
                              }`}
                            >
                              {meta.layer}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="shrink-0 truncate border-t border-rule px-4 py-2.5 text-xs text-muted-ink">
                      {activeTech ? `${activeTech} — ${activeTechMeta.note}` : domain.title}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Narrative & Controls: 3rd on mobile, bottom of right column on desktop */}
            <div className="order-3 flex min-w-0 flex-col justify-between bg-background p-4 sm:p-6 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:px-8 lg:pt-5 lg:pb-8">
              <div>
                <dl className="grid grid-cols-1 gap-4 lg:border-t lg:border-rule lg:pt-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-subtle">What sparked it</dt>
                    <dd className="mt-1 text-justify text-[13px] leading-relaxed text-ink">
                      {current.problemStatement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-subtle">How I approached it</dt>
                    <dd className="mt-1 text-justify text-[13px] leading-relaxed text-ink">
                      {current.technicalApproach}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-rule pt-3.5">
                  <div className="text-xs font-medium text-subtle">Takeaways &amp; status</div>
                  <p className="mt-1 text-justify text-[13px] text-muted-ink">
                    {current.resultsSummary}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5 sm:mt-8 sm:gap-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <Link
                    href={`/projects/${current.slug}`}
                    className={buttonClassName({ variant: 'primary' })}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className={`h-4 w-4 ${ARROW_MOTION.upRight}`} />
                  </Link>

                  {current.githubUrl ? (
                    <a
                      key="source-link"
                      href={current.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClassName({ variant: 'outline' })}
                    >
                      <GitBranch className="h-4 w-4" />
                      <span>Source</span>
                    </a>
                  ) : null}

                  {current.demoUrl ? (
                    <a
                      key="demo-link"
                      href={current.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClassName({ variant: 'outline' })}
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Demo</span>
                    </a>
                  ) : null}
                </div>

                {projects.length > 1 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous project"
                      className={buttonClassName({ variant: 'outline', size: 'icon' })}
                    >
                      <ArrowLeft className={`h-4 w-4 ${ARROW_MOTION.left}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next project"
                      className={buttonClassName({ variant: 'outline', size: 'icon' })}
                    >
                      <ArrowRight className={`h-4 w-4 ${ARROW_MOTION.right}`} />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted-ink hover:text-foreground"
          >
            <span>See all projects</span>
            <ArrowRight className={`h-3.5 w-3.5 ${ARROW_MOTION.right}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
