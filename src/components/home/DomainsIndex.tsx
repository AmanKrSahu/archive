'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DomainInteractivePlate } from '@/components/home/DomainInteractivePlate';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { getDomainPalette } from '@/lib/content/palette';
import { DOMAINS } from '@/lib/content/taxonomy';

const NAVBAR_HEIGHT_PX = 64;
const SCROLL_STEP_VH_DESKTOP = 42;
const SCROLL_STEP_VH_MOBILE = 34;
const SCROLL_RUNWAY_VH_DESKTOP = DOMAINS.length * SCROLL_STEP_VH_DESKTOP;
const SCROLL_RUNWAY_VH_MOBILE = DOMAINS.length * SCROLL_STEP_VH_MOBILE;

export function DomainsIndex() {
  const [activeId, setActiveId] = useState(DOMAINS[0]!.id);
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef(activeId);
  const programmaticLockRef = useRef<{ targetTop: number; timerId: number } | null>(null);

  const clearProgrammaticLock = useCallback(() => {
    const lock = programmaticLockRef.current;
    if (!lock) return;
    window.clearTimeout(lock.timerId);
    programmaticLockRef.current = null;
  }, []);

  const activeIndex = Math.max(
    0,
    DOMAINS.findIndex(d => d.id === activeId)
  );
  const activeDomain = DOMAINS[activeIndex] ?? DOMAINS[0]!;
  const activePalette = getDomainPalette(activeDomain.id);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    let rafId: number | null = null;

    const syncFromScroll = () => {
      rafId = null;
      const section = sectionRef.current;
      const stickyEl = stickyRef.current;
      if (!section || !stickyEl) return;

      const scrollableDistance = section.offsetHeight - stickyEl.offsetHeight;
      if (scrollableDistance <= 0) return;

      const sectionRect = section.getBoundingClientRect();
      const scrolled = NAVBAR_HEIGHT_PX - sectionRect.top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollableDistance));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const lock = programmaticLockRef.current;
      if (lock) {
        if (Math.abs(window.scrollY - lock.targetTop) <= 4) {
          clearProgrammaticLock();
        } else {
          return;
        }
      }

      const nextIndex = Math.min(DOMAINS.length - 1, Math.floor(progress * DOMAINS.length));
      const nextDomain = DOMAINS[nextIndex];
      if (nextDomain && nextDomain.id !== activeIdRef.current) {
        activeIdRef.current = nextDomain.id;
        setActiveId(nextDomain.id);
      }
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const releaseProgrammaticLock = () => {
      clearProgrammaticLock();
    };

    syncFromScroll();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('wheel', releaseProgrammaticLock, { passive: true });
    window.addEventListener('touchmove', releaseProgrammaticLock, { passive: true });
    window.addEventListener('keydown', releaseProgrammaticLock, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      clearProgrammaticLock();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('wheel', releaseProgrammaticLock);
      window.removeEventListener('touchmove', releaseProgrammaticLock);
      window.removeEventListener('keydown', releaseProgrammaticLock);
    };
  }, [clearProgrammaticLock]);

  const handleSelectDomain = (domainId: (typeof DOMAINS)[number]['id'], index: number) => {
    activeIdRef.current = domainId;
    setActiveId(domainId);

    const section = sectionRef.current;
    const stickyEl = stickyRef.current;
    if (!section || !stickyEl) return;

    const scrollableDistance = section.offsetHeight - stickyEl.offsetHeight;
    if (scrollableDistance <= 0) {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${(index + 1) / DOMAINS.length})`;
      }
      return;
    }

    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const targetProgress = (index + 0.5) / DOMAINS.length;
    const targetTop = Math.max(
      0,
      sectionTop - NAVBAR_HEIGHT_PX + targetProgress * scrollableDistance
    );

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${targetProgress})`;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    clearProgrammaticLock();
    programmaticLockRef.current = {
      targetTop,
      timerId: window.setTimeout(() => {
        programmaticLockRef.current = null;
      }, 900),
    };

    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      data-testid="domains-scroll-section"
      style={
        {
          '--domain-scroll-height-mobile': `calc(100svh - 4rem + ${SCROLL_RUNWAY_VH_MOBILE}vh)`,
          '--domain-scroll-height': `calc(100svh - 4rem + ${SCROLL_RUNWAY_VH_DESKTOP}vh)`,
        } as CSSProperties
      }
      className="relative mx-auto max-w-350 min-h-(--domain-scroll-height-mobile) px-4 sm:px-6 lg:mt-16 lg:mb-12 lg:min-h-(--domain-scroll-height) lg:px-10"
    >
      <div
        ref={stickyRef}
        className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center py-4"
      >
        <SectionHeader
          section="Topics"
          title="What I love learning about"
          subtitle="Scroll through each topic to play with an interactive sketch and browse the study notes I have written so far."
          className="pb-4 sm:pb-5 lg:pb-6"
        />

        {/* Mobile & Tablet Horizontal 01..05 Stepper */}
        <div
          role="tablist"
          aria-label="Explore topics"
          className="mt-4 grid grid-cols-5 divide-x divide-rule overflow-hidden rounded-xl border border-rule bg-background lg:hidden"
        >
          {DOMAINS.map((domain, idx) => {
            const isActive = domain.id === activeId;
            const domainPalette = getDomainPalette(domain.id);
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Topic ${domain.index}: ${domain.shortTitle}`}
                onClick={() => handleSelectDomain(domain.id, idx)}
                style={{ '--domain-accent': domainPalette.cssVar } as CSSProperties}
                className="relative flex flex-col items-center justify-center gap-0.5 bg-background px-1 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                {isActive ? (
                  <span
                    key={`tab-bar-${domain.id}`}
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: domainPalette.cssVar }}
                  />
                ) : null}
                <span
                  className="font-mono text-xs font-medium tabular-nums"
                  style={{ color: isActive ? domainPalette.cssVar : 'var(--ink-muted)' }}
                >
                  {domain.index}
                </span>
                <span
                  className={`hidden max-w-full truncate px-1 text-[11px] font-medium sm:block ${
                    isActive ? 'text-foreground' : 'text-muted-ink'
                  }`}
                >
                  {domain.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-8 lg:mt-6 lg:grid-cols-12">
          {/* Desktop Numbered Scroll-Driven Editorial Index */}
          <div className="hidden divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-background lg:col-span-7 lg:block">
            {DOMAINS.map((domain, idx) => {
              const isActive = domain.id === activeId;
              const domainPalette = getDomainPalette(domain.id);
              return (
                <div
                  key={domain.id}
                  style={{ '--domain-accent': domainPalette.cssVar } as CSSProperties}
                  className="relative bg-background transition-colors"
                >
                  {isActive ? (
                    <span
                      key={`bar-${domain.id}`}
                      className="absolute inset-y-0 left-0 w-0.5"
                      style={{ backgroundColor: domainPalette.cssVar }}
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-5 sm:py-3.5">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => handleSelectDomain(domain.id, idx)}
                      className="flex min-w-0 flex-1 items-baseline gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-4"
                    >
                      <span
                        className="shrink-0 font-mono text-sm"
                        style={{ color: isActive ? domainPalette.cssVar : 'var(--ink-muted)' }}
                      >
                        {domain.index}
                      </span>
                      <h3
                        className={`text-base font-semibold leading-snug tracking-tight transition-colors sm:text-xl ${
                          isActive ? 'text-foreground' : 'text-muted-ink hover:text-foreground'
                        }`}
                      >
                        {domain.title}
                      </h3>
                    </button>

                    <Link
                      href={`/journal?domain=${domain.id}`}
                      aria-label={`Browse ${domain.title} notes`}
                      title="Archive"
                      className={buttonClassName({
                        variant: 'outline',
                        className: 'w-9 shrink-0 gap-1 px-0 sm:w-auto sm:px-4',
                      })}
                    >
                      <span className="hidden sm:inline">Archive</span>
                      <ArrowUpRight
                        className={`h-4 w-4 text-muted-foreground ${ARROW_MOTION.upRight}`}
                      />
                    </Link>
                  </div>

                  <div
                    aria-hidden={!isActive}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className={`overflow-hidden ${isActive ? 'visible' : 'invisible'}`}>
                      <div className="px-4 pb-4 pl-10 sm:px-5 sm:pl-13">
                        <p className="text-justify text-[13px] leading-relaxed text-muted-ink">
                          {domain.summary}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {domain.subfields.map(sub => (
                            <Link
                              key={sub}
                              href={`/journal?domain=${domain.id}&q=${encodeURIComponent(sub)}`}
                              tabIndex={isActive ? undefined : -1}
                              className="rounded-full border border-rule bg-background px-3 py-1 text-xs text-muted-ink transition-colors hover:border-(--domain-accent) hover:text-(--domain-accent)"
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Interactive Simulation Plate */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-rule bg-background">
              <div className="relative flex items-center justify-between border-b border-rule bg-background px-5 py-3 text-xs">
                <span className="font-medium" style={{ color: activePalette.cssVar }}>
                  {activeDomain.plateCode}
                </span>
                <span className="font-mono text-subtle">{activeDomain.index} / 05</span>
                <div
                  ref={progressBarRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0"
                  style={{
                    backgroundColor: activePalette.cssVar,
                  }}
                />
              </div>

              <DomainInteractivePlate domain={activeDomain} />

              <div
                style={{ '--domain-accent': activePalette.cssVar } as CSSProperties}
                className="border-t border-rule bg-background p-4 sm:p-5"
              >
                <div className="hidden text-xs font-medium text-subtle lg:block">Active domain</div>
                <div className="text-lg font-semibold tracking-tight text-foreground sm:text-xl lg:mt-1">
                  {activeDomain.title}
                </div>
                <p className="mt-2 text-justify text-[13px] leading-relaxed text-muted-ink lg:hidden">
                  {activeDomain.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    href={`/journal?domain=${activeDomain.id}`}
                    className={buttonClassName({ variant: 'primary' })}
                  >
                    <span>Read Notes</span>
                    <ArrowUpRight className={`h-4 w-4 ${ARROW_MOTION.upRight}`} />
                  </Link>
                  <Link
                    href={`/research?domain=${activeDomain.id}`}
                    className={buttonClassName({ variant: 'outline' })}
                  >
                    <span>Research</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
