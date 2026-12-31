'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { WAVE_SPECTRUM_HEX, getDomainPalette } from '@/lib/content/palette';
import type { DomainDefinition, DomainInteractivePlateProps } from '@/types';

const DOMAIN_CONTROL_CONFIG: Record<
  DomainDefinition['schematicType'],
  { label: string; min: number; max: number; step: number; defaultValue: number; unit: string }
> = {
  neural: { label: 'Signal gain', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.4, unit: '×' },
  quantum: { label: 'Polar θ', min: 0, max: 180, step: 1, defaultValue: 58, unit: '°' },
  physics: { label: 'Mode ratio', min: 1, max: 4, step: 0.1, defaultValue: 2.2, unit: 'ω' },
  robotics: { label: 'Link damping', min: 0.1, max: 1, step: 0.05, defaultValue: 0.35, unit: '' },
  orbital: { label: 'Eccentricity e', min: 0, max: 0.72, step: 0.02, defaultValue: 0.6, unit: '' },
};

export function DomainInteractivePlate({ domain }: DomainInteractivePlateProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  const config = DOMAIN_CONTROL_CONFIG[domain.schematicType];
  const [paramValues, setParamValues] = useState<Record<DomainDefinition['schematicType'], number>>(
    {
      neural: DOMAIN_CONTROL_CONFIG.neural.defaultValue,
      quantum: DOMAIN_CONTROL_CONFIG.quantum.defaultValue,
      physics: DOMAIN_CONTROL_CONFIG.physics.defaultValue,
      robotics: DOMAIN_CONTROL_CONFIG.robotics.defaultValue,
      orbital: DOMAIN_CONTROL_CONFIG.orbital.defaultValue,
    }
  );

  const activeParam = paramValues[domain.schematicType];
  const palette = getDomainPalette(domain.id);
  const paramRef = useRef(activeParam);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    paramRef.current = activeParam;
    redrawRef.current?.();
  }, [activeParam, domain.schematicType]);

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
    let isVisible = true;
    let animationId: number | null = null;
    const startTime = performance.now();
    const pointer = { x: 0, y: 0, active: false };

    // Persistent orbital trail & robotics arm state
    const orbitalTrail: Array<{ x: number; y: number }> = [];
    const armState = { theta1: -0.75, theta2: 1.05 };
    let pulseBurstAt = -10;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupSize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width || 420;
      height = rect.height || 240;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const draw = (t: number) => {
      if (!ctx || width <= 0 || height <= 0) return;
      const isDark = themeRef.current === 'dark';
      const spectrum = isDark ? WAVE_SPECTRUM_HEX.dark : WAVE_SPECTRUM_HEX.light;
      const domainPalette = getDomainPalette(domain.id);
      const ink = isDark ? 'rgba(255, 255, 255, 0.88)' : 'rgba(9, 9, 11, 0.88)';
      const muted = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(9, 9, 11, 0.24)';
      const subtle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(9, 9, 11, 0.1)';
      const accent = isDark ? domainPalette.darkHex : domainPalette.lightHex;
      const accentSoft = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(9, 9, 11, 0.12)';
      const brass = isDark ? domainPalette.secondaryDarkHex : domainPalette.secondaryLightHex;
      const bgFill = isDark ? '#000000' : '#ffffff';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const param = paramRef.current;

      if (domain.schematicType === 'neural') {
        const layers = [
          [
            { x: width * 0.16, y: height * 0.25 },
            { x: width * 0.16, y: height * 0.5 },
            { x: width * 0.16, y: height * 0.75 },
          ],
          [
            { x: width * 0.48, y: height * 0.2 },
            { x: width * 0.48, y: height * 0.4 },
            { x: width * 0.48, y: height * 0.6 },
            { x: width * 0.48, y: height * 0.8 },
          ],
          [
            { x: width * 0.82, y: height * 0.36 },
            { x: width * 0.82, y: height * 0.64 },
          ],
        ];

        const speed = param * 0.9;
        const burst = Math.max(0, 1 - (t - pulseBurstAt) * 0.8);

        for (let l = 0; l < layers.length - 1; l++) {
          const from = layers[l]!;
          const to = layers[l + 1]!;
          from.forEach((a, i) => {
            to.forEach((b, j) => {
              const phase = (t * speed + (i * 0.37 + j * 0.23 + l * 0.5)) % 1;
              ctx!.strokeStyle = subtle;
              ctx!.lineWidth = 1.1;
              ctx!.beginPath();
              ctx!.moveTo(a.x, a.y);
              ctx!.lineTo(b.x, b.y);
              ctx!.stroke();

              // Traveling synapse impulse across WaveAnimation spectrum
              const px = a.x + (b.x - a.x) * phase;
              const py = a.y + (b.y - a.y) * phase;
              const isHighlighted = (i + j) % 2 === 0 || burst > 0.1;
              const edgeColor = spectrum[(i + j + l) % spectrum.length]!;
              ctx!.fillStyle = isHighlighted ? edgeColor : muted;
              ctx!.beginPath();
              ctx!.arc(px, py, isHighlighted ? 2.4 + burst * 1.4 : 1.6, 0, Math.PI * 2);
              ctx!.fill();
            });
          });
        }

        layers.forEach((layer, li) => {
          layer.forEach((node, ni) => {
            const distPointer = pointer.active
              ? Math.hypot(pointer.x - node.x, pointer.y - node.y)
              : 999;
            const hoverBoost = distPointer < 44 ? 1 - distPointer / 44 : 0;
            const pulse = 0.5 + 0.5 * Math.sin(t * speed * 3 + li * 1.3 + ni * 0.9);
            const r = 6 + hoverBoost * 2.5;
            const nodeColor = spectrum[(li + ni) % spectrum.length]!;

            ctx!.fillStyle = bgFill;
            ctx!.strokeStyle = hoverBoost > 0.2 || pulse > 0.72 ? nodeColor : ink;
            ctx!.lineWidth = 1.6;
            ctx!.beginPath();
            ctx!.arc(node.x, node.y, r, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.stroke();

            if (pulse > 0.55 || hoverBoost > 0.1) {
              ctx!.save();
              ctx!.globalAlpha = 0.25;
              ctx!.fillStyle = nodeColor;
              ctx!.beginPath();
              ctx!.arc(node.x, node.y, r + 5 * Math.max(pulse, hoverBoost), 0, Math.PI * 2);
              ctx!.fill();
              ctx!.restore();
            }
          });
        });

        ctx.fillStyle = muted;
        ctx.font = '11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('Click or hover nodes to fire activation pulse', 16, height - 14, width - 32);
      } else if (domain.schematicType === 'quantum') {
        const cx = width * 0.34;
        const cy = height * 0.5;
        const R = Math.min(width * 0.22, height * 0.36);

        const thetaRad = (param * Math.PI) / 180;
        const phiRad = pointer.active ? (pointer.x / width) * Math.PI * 2 : t * 1.15;

        // Bloch sphere circle & equatorial ellipse
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = muted;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R, R * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Z-axis
        ctx.strokeStyle = subtle;
        ctx.beginPath();
        ctx.moveTo(cx, cy - R - 10);
        ctx.lineTo(cx, cy + R + 10);
        ctx.stroke();

        // Projected state vector
        const vx = Math.sin(thetaRad) * Math.cos(phiRad);
        const vy = Math.sin(thetaRad) * Math.sin(phiRad);
        const vz = Math.cos(thetaRad);
        const sx = cx + R * (vx + vy * 0.3);
        const sy = cy - R * (vz - vy * 0.18);

        ctx.strokeStyle = accentSoft;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx, cy);
        ctx.stroke();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Live probability bars on right
        const p0 = Math.cos(thetaRad / 2) ** 2;
        const p1 = Math.sin(thetaRad / 2) ** 2;
        const barX = width * 0.64;
        const barW = width * 0.26;

        ctx.fillStyle = ink;
        ctx.font = '11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(`|0⟩  ${(p0 * 100).toFixed(1)}%`, barX, cy - 26);
        ctx.fillStyle = subtle;
        ctx.fillRect(barX, cy - 18, barW, 8);
        ctx.fillStyle = accent;
        ctx.fillRect(barX, cy - 18, barW * p0, 8);

        ctx.fillStyle = ink;
        ctx.fillText(`|1⟩  ${(p1 * 100).toFixed(1)}%`, barX, cy + 20);
        ctx.fillStyle = subtle;
        ctx.fillRect(barX, cy + 28, barW, 8);
        ctx.fillStyle = brass;
        ctx.fillRect(barX, cy + 28, barW * p1, 8);
      } else if (domain.schematicType === 'physics') {
        const padX = 28;
        const plotW = width - padX * 2;
        const midY = height * 0.5;
        const amp = height * 0.26;

        // Axes
        ctx.strokeStyle = subtle;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padX, midY);
        ctx.lineTo(width - padX, midY);
        ctx.stroke();

        // Carrier envelope (brass dashed)
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = brass;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const x = padX + u * plotW;
          const env = Math.sin(u * Math.PI * param + t * 0.8) * amp * 0.55;
          if (i === 0) ctx.moveTo(x, midY - env);
          else ctx.lineTo(x, midY - env);
        }
        ctx.stroke();
        ctx.restore();

        // Superposition wave (blueprint)
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const u = i / 160;
          const x = padX + u * plotW;
          const y1 = Math.sin(u * Math.PI * 2 * param - t * 2.1);
          const y2 = Math.sin(u * Math.PI * 2 * (param * 0.5) + t * 1.4);
          const y = midY - (y1 + y2) * 0.5 * amp;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Phase tracer bead
        const tracerU = (t * 0.18) % 1;
        const tx = padX + tracerU * plotW;
        const ty =
          midY -
          (Math.sin(tracerU * Math.PI * 2 * param - t * 2.1) +
            Math.sin(tracerU * Math.PI * 2 * (param * 0.5) + t * 1.4)) *
            0.5 *
            amp;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(tx, ty, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (domain.schematicType === 'robotics') {
        const baseX = width * 0.34;
        const baseY = height * 0.78;
        const L1 = Math.min(width * 0.24, height * 0.42);
        const L2 = L1 * 0.85;

        const targetX = pointer.active
          ? pointer.x
          : baseX + Math.cos(t * 0.9) * (L1 * 0.75) + L1 * 0.45;
        const targetY = pointer.active
          ? pointer.y
          : baseY - L1 * 0.72 + Math.sin(t * 1.8) * (L1 * 0.32);

        // Clamp target into reachable annulus
        let dx = targetX - baseX;
        let dy = targetY - baseY;
        const rawDist = Math.hypot(dx, dy) || 1;
        const minR = Math.abs(L1 - L2) + 8;
        const maxR = L1 + L2 - 6;
        const d = Math.max(minR, Math.min(maxR, rawDist));
        dx = (dx / rawDist) * d;
        dy = (dy / rawDist) * d;

        // Analytic 2-DOF IK
        const cos2 = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
        const targetT2 = Math.acos(cos2);
        const targetT1 =
          Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(targetT2), L1 + L2 * Math.cos(targetT2));

        const alpha = prefersReducedMotion ? 1 : Math.max(0.08, 1 - param * 0.75);
        armState.theta1 += (targetT1 - armState.theta1) * alpha;
        armState.theta2 += (targetT2 - armState.theta2) * alpha;

        const elbowX = baseX + L1 * Math.cos(armState.theta1);
        const elbowY = baseY + L1 * Math.sin(armState.theta1);
        const endX = elbowX + L2 * Math.cos(armState.theta1 + armState.theta2);
        const endY = elbowY + L2 * Math.sin(armState.theta1 + armState.theta2);

        // Workspace reach arc
        ctx.save();
        ctx.setLineDash([3, 5]);
        ctx.strokeStyle = subtle;
        ctx.beginPath();
        ctx.arc(baseX, baseY, maxR, -Math.PI, 0);
        ctx.stroke();
        ctx.restore();

        // Target reticle
        const gx = baseX + dx;
        const gy = baseY + dy;
        ctx.strokeStyle = brass;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(gx, gy, 7, 0, Math.PI * 2);
        ctx.stroke();

        // Ground pedestal
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(baseX - 28, baseY + 6);
        ctx.lineTo(baseX + 28, baseY + 6);
        ctx.stroke();

        // Arm links
        ctx.strokeStyle = ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.lineTo(elbowX, elbowY);
        ctx.stroke();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(elbowX, elbowY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Joints
        ctx.fillStyle = bgFill;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(baseX, baseY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = accent;
        ctx.beginPath();
        ctx.arc(elbowX, elbowY, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(endX, endY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = muted;
        ctx.font = '11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(
          'Move pointer inside canvas to steer end-effector',
          16,
          height - 14,
          width - 32
        );
      } else {
        // Keplerian elliptical orbit with focus & dynamic velocity
        const e = param;
        const a = Math.min(width * 0.34, height * 0.56);
        const b = a * Math.sqrt(Math.max(0.1, 1 - e * e));
        const c = a * e;
        const cx = width * 0.5;
        const cy = height * 0.5;
        const rot = -0.18;

        const focusX = cx - c * Math.cos(rot);
        const focusY = cy - c * Math.sin(rot);

        // Orbit ellipse
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(cx, cy, a, b, rot, 0, Math.PI * 2);
        ctx.stroke();

        // Solve Kepler's equation M = E - e sin(E) via 4 Newton steps
        const M = (t * 0.85) % (Math.PI * 2);
        let E = M;
        for (let iter = 0; iter < 4; iter++) {
          E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
        }

        const ox = a * Math.cos(E);
        const oy = b * Math.sin(E);
        const sx = cx + ox * Math.cos(rot) - oy * Math.sin(rot);
        const sy = cy + ox * Math.sin(rot) + oy * Math.cos(rot);

        orbitalTrail.push({ x: sx, y: sy });
        if (orbitalTrail.length > 28) orbitalTrail.shift();

        if (orbitalTrail.length > 1) {
          ctx.strokeStyle = accentSoft;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(orbitalTrail[0]!.x, orbitalTrail[0]!.y);
          for (let i = 1; i < orbitalTrail.length; i++) {
            ctx.lineTo(orbitalTrail[i]!.x, orbitalTrail[i]!.y);
          }
          ctx.stroke();
        }

        // Radius vector
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = muted;
        ctx.beginPath();
        ctx.moveTo(focusX, focusY);
        ctx.lineTo(sx, sy);
        ctx.stroke();
        ctx.restore();

        // Focal body
        ctx.strokeStyle = subtle;
        ctx.beginPath();
        ctx.arc(focusX, focusY, 20, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = brass;
        ctx.beginPath();
        ctx.arc(focusX, focusY, 9, 0, Math.PI * 2);
        ctx.fill();

        // Spacecraft
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.8, 0, Math.PI * 2);
        ctx.fill();

        const rRatio = 1 - e * Math.cos(E);
        ctx.fillStyle = muted;
        ctx.font = '11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(`r / a = ${rRatio.toFixed(2)}`, 16, height - 14);
      }
    };

    setupSize();

    const tick = (now: number) => {
      if (!isVisible) {
        animationId = null;
        return;
      }
      draw((now - startTime) / 1000);
      animationId = requestAnimationFrame(tick);
    };

    redrawRef.current = () => draw((performance.now() - startTime) / 1000);

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(tick);
    } else {
      draw(0);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (prefersReducedMotion) draw(0);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = () => {
      pulseBurstAt = (performance.now() - startTime) / 1000;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            setupSize();
            draw((performance.now() - startTime) / 1000);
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
                animationId = requestAnimationFrame(tick);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    return () => {
      redrawRef.current = null;
      if (animationId !== null) cancelAnimationFrame(animationId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [domain.id, domain.schematicType]);

  return (
    <div>
      <div className="relative h-48 w-full bg-background bg-dots sm:h-56 lg:h-60">
        <canvas ref={canvasRef} className="block h-full w-full cursor-crosshair" />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-rule bg-background px-4 py-3 sm:gap-4 sm:px-5">
        <label
          htmlFor={`domain-param-${domain.id}`}
          className="min-w-0 text-xs font-medium text-muted-ink"
        >
          {config.label}{' '}
          <span className="ml-1 font-mono text-ink tabular-nums">
            {activeParam.toFixed(config.step < 0.1 ? 2 : config.step < 1 ? 1 : 0)}
            {config.unit}
          </span>
        </label>
        <input
          id={`domain-param-${domain.id}`}
          type="range"
          min={config.min}
          max={config.max}
          step={config.step}
          value={activeParam}
          onChange={e => {
            const next = Number(e.target.value);
            setParamValues(prev => ({ ...prev, [domain.schematicType]: next }));
          }}
          style={{ accentColor: palette.cssVar }}
          className="w-28 shrink-0 sm:w-44"
        />
      </div>
    </div>
  );
}
