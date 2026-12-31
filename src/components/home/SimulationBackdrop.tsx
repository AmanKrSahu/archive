'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { WAVE_SPECTRUM_HEX } from '@/lib/content/palette';
import type { Particle } from '@/types';

/**
 * Computes a smooth coupled-oscillator & curl vector field for the backdrop simulation.
 */
function sampleField(
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
  pointer: { x: number; y: number; active: boolean }
): { dx: number; dy: number } {
  const nx = (x / Math.max(w, 1)) * 2 - 1;
  const ny = (y / Math.max(h, 1)) * 2 - 1;

  // Coupled Hamiltonian + wave interference field
  const angle =
    Math.sin(nx * 2.6 + t * 0.35) * 1.15 +
    Math.cos(ny * 2.2 - t * 0.28) * 1.05 +
    Math.atan2(ny, nx) * 0.35;

  let dx = Math.cos(angle) * 0.85 - ny * 0.25;
  let dy = Math.sin(angle) * 0.85 + nx * 0.25;

  if (pointer.active) {
    const px = pointer.x - x;
    const py = pointer.y - y;
    const distSq = px * px + py * py;
    const radius = 190;
    if (distSq > 1 && distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      const strength = (1 - dist / radius) * 0.85;
      // Tangential swirl + gentle attraction around pointer
      dx += (-py / dist) * strength + (px / dist) * strength * 0.25;
      dy += (px / dist) * strength + (py / dist) * strength * 0.25;
    }
  }

  return { dx, dy };
}

function createParticle(w: number, h: number, index: number): Particle {
  // Deterministic initial spread balanced across left/right flanks and full canvas
  const seedA = Math.sin(index * 12.9898) * 43758.5453;
  const seedB = Math.sin(index * 78.233) * 43758.5453;
  const rx = seedA - Math.floor(seedA);
  const ry = seedB - Math.floor(seedB);

  return {
    x: rx * w,
    y: ry * h,
    vx: 0,
    vy: 0,
    life: Math.floor((index * 17) % 160),
    maxLife: 150 + (index % 90),
    colorIdx: index % 4,
    accent: index % 2 === 0,
    history: [],
  };
}

/**
 * Interactive HTML5 Canvas 2D phase-space & vector-field simulation backdrop.
 */
export function SimulationBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const redrawStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawStaticRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const container = canvas.parentElement;
    if (!container) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];

    const pointer = { x: 0, y: 0, active: false };
    let isVisible = true;
    let animationId: number | null = null;
    let startTime = performance.now();

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupSize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width || 1200;
      height = rect.height || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const count = width < 640 ? 38 : 68;
      particles = Array.from({ length: count }, (_, idx) => createParticle(width, height, idx));
    };

    const drawStaticOrFrame = (elapsedSec: number, stepPhysics: boolean) => {
      if (!ctx || width <= 0 || height <= 0) return;

      const isDark = themeRef.current === 'dark';
      const spectrum = isDark ? WAVE_SPECTRUM_HEX.dark : WAVE_SPECTRUM_HEX.light;
      const gridStroke = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)';
      const orbitStroke = isDark ? 'rgba(255, 255, 255, 0.11)' : 'rgba(15, 23, 42, 0.1)';
      const trailMuted = isDark ? 'rgba(226, 232, 240, 0.22)' : 'rgba(15, 23, 42, 0.18)';
      const dotMuted = isDark ? 'rgba(255, 255, 255, 0.42)' : 'rgba(15, 23, 42, 0.36)';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle coupled phase-space reference rings
      const cx = width / 2;
      const cy = height / 2;
      ctx.save();
      ctx.strokeStyle = orbitStroke;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      const rx = Math.min(width * 0.4, 520);
      const ry = Math.min(height * 0.4, 175);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, -0.06, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.72, ry * 0.72, 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 2. Sparse vector-field orientation needles
      const spacing = width < 640 ? 52 : 48;
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = spacing * 0.6; gx < width; gx += spacing) {
        for (let gy = spacing * 0.55; gy < height; gy += spacing) {
          const { dx, dy } = sampleField(gx, gy, width, height, elapsedSec, pointer);
          const mag = Math.hypot(dx, dy) || 1;
          const ux = (dx / mag) * 6;
          const uy = (dy / mag) * 6;
          ctx.moveTo(gx - ux, gy - uy);
          ctx.lineTo(gx + ux, gy + uy);
        }
      }
      ctx.stroke();

      // 3. Coupled orbital tracer nodes on outer phase ring
      for (let k = 0; k < 2; k++) {
        const theta = elapsedSec * (0.28 + k * 0.12) + k * Math.PI;
        const rot = k === 0 ? -0.06 : 0.08;
        const rScale = k === 0 ? 1 : 0.72;
        const ox = rx * rScale * Math.cos(theta);
        const oy = ry * rScale * Math.sin(theta);
        const px = cx + ox * Math.cos(rot) - oy * Math.sin(rot);
        const py = cy + ox * Math.sin(rot) + oy * Math.cos(rot);

        const tracerColor = spectrum[k % spectrum.length]!;
        ctx.fillStyle = tracerColor;
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = tracerColor;
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Flowing dynamical particles & trails
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        if (stepPhysics) {
          const { dx, dy } = sampleField(p.x, p.y, width, height, elapsedSec, pointer);
          p.vx = p.vx * 0.78 + dx * 0.55;
          p.vy = p.vy * 0.78 + dy * 0.55;
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;

          p.history.push({ x: p.x, y: p.y });
          if (p.history.length > 18) {
            p.history.shift();
          }

          if (
            p.life >= p.maxLife ||
            p.x < -20 ||
            p.x > width + 20 ||
            p.y < -20 ||
            p.y > height + 20
          ) {
            const reset = createParticle(width, height, i + Math.floor(elapsedSec * 13));
            p.x = reset.x;
            p.y = reset.y;
            p.vx = 0;
            p.vy = 0;
            p.life = 0;
            p.history = [];
          }
        }

        const pColor = spectrum[p.colorIdx % spectrum.length]!;
        if (p.history.length > 1) {
          ctx.save();
          ctx.globalAlpha = p.accent ? 0.5 : 1;
          ctx.strokeStyle = p.accent ? pColor : trailMuted;
          ctx.lineWidth = p.accent ? 1.25 : 1;
          ctx.beginPath();
          ctx.moveTo(p.history[0]!.x, p.history[0]!.y);
          for (let j = 1; j < p.history.length; j++) {
            ctx.lineTo(p.history[j]!.x, p.history[j]!.y);
          }
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = p.accent ? pColor : dotMuted;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.accent ? 1.8 : 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    setupSize();

    // Warm up a few steps so trails are visible immediately on initial frame
    for (let step = 0; step < 14; step++) {
      drawStaticOrFrame(step * 0.04, true);
    }

    const tick = (now: number) => {
      if (!isVisible) {
        animationId = null;
        return;
      }
      const elapsedSec = (now - startTime) / 1000;
      drawStaticOrFrame(elapsedSec, true);
      animationId = requestAnimationFrame(tick);
    };

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(tick);
    } else {
      redrawStaticRef.current = () => drawStaticOrFrame(0, false);
      drawStaticOrFrame(0, false);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (prefersReducedMotion) {
        drawStaticOrFrame(0, false);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const hostSection = container.closest('section') ?? container;
    hostSection.addEventListener('pointermove', handlePointerMove as EventListener);
    hostSection.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            setupSize();
            if (prefersReducedMotion) {
              drawStaticOrFrame(0, false);
            }
          })
        : null;
    resizeObserver?.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            entries => {
              const entry = entries[0];
              if (!entry) return;
              isVisible = entry.isIntersecting;
              if (isVisible && !prefersReducedMotion && animationId === null) {
                startTime = performance.now();
                animationId = requestAnimationFrame(tick);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    return () => {
      redrawStaticRef.current = null;
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
      hostSection.removeEventListener('pointermove', handlePointerMove as EventListener);
      hostSection.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none block h-full w-full"
    />
  );
}
