'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { WAVE_SPECTRUM_HEX } from '@/lib/content/palette';
import type { ProjectInteractivePreviewProps } from '@/types';

export function ProjectInteractivePreview({
  schematicId,
  compact = false,
}: ProjectInteractivePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const [pulseCount, setPulseCount] = useState(0);
  const pulseRef = useRef(0);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    pulseRef.current = pulseCount;
    redrawRef.current?.();
  }, [pulseCount]);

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
    let replayTriggeredAt = -10;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupSize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width || (compact ? 240 : 400);
      height = rect.height || (compact ? 96 : 290);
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
      const ink = isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(9, 9, 11, 0.85)';
      const muted = isDark ? 'rgba(255, 255, 255, 0.42)' : 'rgba(9, 9, 11, 0.42)';
      const subtle = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(9, 9, 11, 0.12)';
      const violet = spectrum[0];
      const rose = spectrum[1];
      const gold = spectrum[2];
      const lime = spectrum[3];
      const orange = spectrum[4];
      const bgFill = isDark ? '#000000' : '#ffffff';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const phaseOffset = pulseRef.current * 0.9;

      if (schematicId === 'quantum-sim') {
        if (!compact) {
          // Upper register: 3-qubit circuit diagram with animated gate sweep
          const padX = 24;
          const wireYs = [height * 0.15, height * 0.26, height * 0.37];
          const sweepX = padX + ((t * 0.25 + phaseOffset * 0.15) % 1) * (width - padX * 2);

          wireYs.forEach((wy, wi) => {
            ctx.strokeStyle = subtle;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(padX, wy);
            ctx.lineTo(width - padX, wy);
            ctx.stroke();

            ctx.fillStyle = muted;
            ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
            ctx.fillText(`q${wi}`, padX - 16, wy + 3.5);
          });

          // Gates: H on q0, Ry on q2, Rz on q0
          const gates = [
            { x: width * 0.24, y: wireYs[0]!, label: 'H', color: violet },
            { x: width * 0.44, y: wireYs[2]!, label: 'Ry', color: rose },
            { x: width * 0.76, y: wireYs[0]!, label: 'Rz', color: gold },
          ];
          gates.forEach(g => {
            ctx!.fillStyle = bgFill;
            ctx!.strokeStyle = g.color;
            ctx!.lineWidth = 1.25;
            ctx!.beginPath();
            ctx!.roundRect(g.x - 11, g.y - 10, 22, 20, 4);
            ctx!.fill();
            ctx!.stroke();

            ctx!.fillStyle = g.color;
            ctx!.font = '10px ui-monospace, SFMono-Regular, monospace';
            ctx!.textAlign = 'center';
            ctx!.textBaseline = 'middle';
            ctx!.fillText(g.label, g.x, g.y + 0.5);
          });
          ctx!.textAlign = 'start';
          ctx!.textBaseline = 'alphabetic';

          // CNOT links
          [
            { x: width * 0.36, c: wireYs[0]!, tgt: wireYs[1]!, color: rose },
            { x: width * 0.62, c: wireYs[1]!, tgt: wireYs[2]!, color: lime },
          ].forEach(cnot => {
            ctx!.strokeStyle = cnot.color;
            ctx!.lineWidth = 1.25;
            ctx!.beginPath();
            ctx!.moveTo(cnot.x, cnot.c);
            ctx!.lineTo(cnot.x, cnot.tgt + 6);
            ctx!.stroke();

            ctx!.fillStyle = cnot.color;
            ctx!.beginPath();
            ctx!.arc(cnot.x, cnot.c, 3.2, 0, Math.PI * 2);
            ctx!.fill();

            ctx!.fillStyle = bgFill;
            ctx!.beginPath();
            ctx!.arc(cnot.x, cnot.tgt, 6, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.stroke();
          });

          // Vertical evolution cursor
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.globalAlpha = 0.45;
          ctx.strokeStyle = violet;
          ctx.beginPath();
          ctx.moveTo(sweepX, wireYs[0]! - 12);
          ctx.lineTo(sweepX, wireYs[2]! + 12);
          ctx.stroke();
          ctx.restore();
        }

        // Statevector probability bars across WaveAnimation spectrum
        const bars = compact ? 6 : 8;
        const padX = compact ? 18 : 24;
        const baseY = height * (compact ? 0.82 : 0.82);
        const maxBarH = height * (compact ? 0.56 : 0.34);
        const stepW = (width - padX * 2) / bars;

        ctx.strokeStyle = subtle;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padX, baseY);
        ctx.lineTo(width - padX, baseY);
        ctx.stroke();

        for (let i = 0; i < bars; i++) {
          const val =
            0.22 +
            0.74 * Math.abs(Math.sin(t * 1.15 + i * 0.75 + phaseOffset)) * (i % 2 === 0 ? 1 : 0.82);
          const barH = val * maxBarH;
          const bx = padX + i * stepW + stepW * 0.2;
          const bw = stepW * 0.6;
          const barColor = spectrum[i % spectrum.length]!;

          ctx.save();
          ctx.globalAlpha = 0.16;
          ctx.fillStyle = barColor;
          ctx.fillRect(bx, baseY - barH, bw, barH);
          ctx.restore();

          ctx.strokeStyle = barColor;
          ctx.lineWidth = 1.25;
          ctx.strokeRect(bx, baseY - barH, bw, barH);

          ctx.fillStyle = barColor;
          ctx.beginPath();
          ctx.arc(bx + bw / 2, baseY - barH, compact ? 2 : 2.8, 0, Math.PI * 2);
          ctx.fill();

          if (!compact) {
            ctx.fillStyle = muted;
            ctx.font = '9.5px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`|${i.toString(2).padStart(3, '0')}⟩`, bx + bw / 2, baseY + 14);
          }
        }
        ctx.textAlign = 'start';

        if (!compact) {
          ctx.fillStyle = muted;
          ctx.font = '10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText('Click canvas to step unitary state U(θ)', 16, height - 10);
        }
      } else if (schematicId === 'orbital-solver') {
        const cx = width * 0.5;
        const cy = height * (compact ? 0.52 : 0.46);
        const rInner = Math.min(width, height) * (compact ? 0.19 : 0.17);
        const rOuter = Math.min(width, height) * (compact ? 0.41 : 0.37);

        // Inner & outer circular orbits
        ctx.strokeStyle = subtle;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        // Hohmann transfer ellipse (rose)
        const a = (rInner + rOuter) / 2;
        const c = (rOuter - rInner) / 2;
        const b = Math.sqrt(rInner * rOuter);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = rose;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx - c, cy, a, b, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Periapsis / Apoapsis markers (lime & violet)
        if (!compact) {
          ctx.fillStyle = lime;
          ctx.beginPath();
          ctx.arc(cx + rInner, cy, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = violet;
          ctx.beginPath();
          ctx.arc(cx - rOuter, cy, 3.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = muted;
          ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText('Δv₁', cx + rInner + 6, cy + 4);
          ctx.fillText('Δv₂', cx - rOuter - 22, cy + 4);
        }

        // Spacecraft traversing transfer arc
        const u = ((t * 0.45 + phaseOffset * 0.25) % 1) * Math.PI * 2;
        const sx = cx - c + a * Math.cos(u);
        const sy = cy + b * Math.sin(u);

        ctx.strokeStyle = muted;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        // Central body (gold)
        ctx.fillStyle = gold;
        ctx.beginPath();
        ctx.arc(cx, cy, compact ? 5 : 8.5, 0, Math.PI * 2);
        ctx.fill();

        // Craft (violet)
        ctx.fillStyle = violet;
        ctx.beginPath();
        ctx.arc(sx, sy, compact ? 3.2 : 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (!compact) {
          ctx.fillStyle = muted;
          ctx.font = '10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText('Hohmann transfer · Click to cycle burn', 16, height - 10);
        }
      } else if (schematicId === 'auth-security') {
        // Trust-boundary authentication, PKCE/CSRF gate, RTR hash check & replay kill-switch
        const replayElapsed = t - replayTriggeredAt;
        const isReplayAlert = replayElapsed >= 0 && replayElapsed < 2.2;
        const alertFade = isReplayAlert ? Math.max(0, 1 - replayElapsed / 2.2) : 0;

        const cy = height * (compact ? 0.5 : 0.46);
        const nodes = [
          {
            x: width * 0.12,
            y: cy,
            label: 'Client',
            color: ink,
            hint: 'Client · Memory JWT + HttpOnly refresh cookie',
            w: compact ? 18 : 50,
            h: compact ? 14 : 24,
          },
          {
            x: width * 0.31,
            y: cy,
            label: 'Gate',
            color: violet,
            hint: 'Gate · Origin policy, double-submit CSRF & PKCE',
            w: compact ? 18 : 44,
            h: compact ? 14 : 24,
          },
          {
            x: width * 0.53,
            y: cy,
            label: 'IdP',
            color: isReplayAlert ? rose : gold,
            hint: 'IdP Core · RS256 JWKS signing & rotation ring',
            w: compact ? 22 : 52,
            h: compact ? 22 : 52,
            isRing: true,
          },
          {
            x: width * 0.74,
            y: height * (compact ? 0.25 : 0.24),
            label: 'RTR',
            color: rose,
            hint: 'RTR · SHA-256 single-use token digest in Redis',
            w: compact ? 18 : 44,
            h: compact ? 14 : 24,
          },
          {
            x: width * 0.74,
            y: height * (compact ? 0.75 : 0.68),
            label: 'MFA',
            color: lime,
            hint: 'MFA · Single-use WebAuthn / TOTP challenge',
            w: compact ? 18 : 44,
            h: compact ? 14 : 24,
          },
          {
            x: width * 0.9,
            y: cy,
            label: isReplayAlert ? 'Kill' : 'JWT',
            color: isReplayAlert ? rose : orange,
            hint: isReplayAlert
              ? 'Kill-switch · Session revoked in DB & Redis (401)'
              : 'Session · Short-lived RS256 access token issued',
            w: compact ? 18 : 44,
            h: compact ? 14 : 24,
          },
        ];

        const edges: Array<[number, number, string]> = [
          [0, 1, violet],
          [1, 2, gold],
          [2, 3, rose],
          [2, 4, lime],
          [3, 5, isReplayAlert ? rose : orange],
          [4, 5, orange],
        ];

        // Vertical trust boundary dashed line between Client and Gate
        const boundaryX = (nodes[0]!.x + nodes[1]!.x) / 2;
        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = isReplayAlert ? rose : subtle;
        ctx.globalAlpha = isReplayAlert ? 0.55 : 1;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(boundaryX, height * 0.14);
        ctx.lineTo(boundaryX, height * (compact ? 0.86 : 0.8));
        ctx.stroke();
        ctx.restore();

        // Draw edges and animated verification packets
        edges.forEach(([fromIdx, toIdx, edgeColor], ei) => {
          const a = nodes[fromIdx]!;
          const b = nodes[toIdx]!;
          const isKillPath =
            isReplayAlert && (fromIdx === 2 || fromIdx === 3) && (toIdx === 3 || toIdx === 5);

          ctx.strokeStyle = isKillPath ? rose : subtle;
          ctx.lineWidth = isKillPath ? 1.5 : 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const speed = isReplayAlert ? 1.15 : 0.58;
          const prog = (t * speed + ei * 0.19) % 1;
          const px = a.x + (b.x - a.x) * prog;
          const py = a.y + (b.y - a.y) * prog;
          ctx.fillStyle = isKillPath ? rose : edgeColor;
          ctx.beginPath();
          ctx.arc(px, py, compact ? 2.1 : isKillPath ? 3.5 : 2.9, 0, Math.PI * 2);
          ctx.fill();
        });

        // Expanding replay-alert ripple around IdP / RTR when clicked
        const hub = nodes[2]!;
        if (isReplayAlert) {
          const rippleR = (compact ? 14 : 26) + (1 - alertFade) * (compact ? 26 : 58);
          ctx.save();
          ctx.globalAlpha = alertFade * 0.65;
          ctx.strokeStyle = rose;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(hub.x, hub.y, rippleR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Draw central rotating cryptographic verification ring
        const outerR = compact ? 13 : 30;
        const innerR = compact ? 9 : 22;
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = isReplayAlert ? rose : subtle;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, outerR, t * 0.45, t * 0.45 + Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = isReplayAlert ? rose : gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, outerR - (compact ? 1 : 0), -t * 1.1, -t * 1.1 + Math.PI * 0.85);
        ctx.stroke();

        ctx.fillStyle = bgFill;
        ctx.strokeStyle = isReplayAlert ? rose : ink;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, innerR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp padlock glyph inside the IdP ring
        if (!compact) {
          const lockColor = isReplayAlert ? rose : gold;
          ctx.strokeStyle = lockColor;
          ctx.fillStyle = lockColor;
          ctx.lineWidth = 1.4;
          // Shackle
          ctx.beginPath();
          ctx.arc(hub.x, hub.y - 3, 5, Math.PI, 0, false);
          ctx.stroke();
          // Body
          ctx.beginPath();
          ctx.roundRect(hub.x - 7, hub.y - 2.5, 14, 10.5, 2.5);
          ctx.stroke();
          // Keyhole dot
          ctx.beginPath();
          ctx.arc(hub.x, hub.y + 2.8, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw rectangular nodes & resolve hover hint
        let activeHint: string | null = null;
        nodes.forEach((node, idx) => {
          const hover =
            pointer.active &&
            Math.abs(pointer.x - node.x) < node.w * 0.72 &&
            Math.abs(pointer.y - node.y) < node.h * 0.72;
          if (hover) activeHint = node.hint;
          if (node.isRing) return;

          const active = hover || (isReplayAlert && (idx === 3 || idx === 5));
          ctx.fillStyle = bgFill;
          ctx.strokeStyle = active ? node.color : idx === 0 ? subtle : node.color;
          ctx.lineWidth = active ? 1.7 : 1.25;
          ctx.beginPath();
          ctx.roundRect(node.x - node.w / 2, node.y - node.h / 2, node.w, node.h, 5);
          ctx.fill();
          ctx.stroke();

          if (!compact) {
            ctx.fillStyle = active ? node.color : idx === 0 ? ink : node.color;
            ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.x, node.y + 0.5);
          }
        });
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';

        if (!compact) {
          ctx.font = '10.5px ui-monospace, SFMono-Regular, monospace';
          if (isReplayAlert) {
            ctx.fillStyle = rose;
            ctx.fillText('Replay detected · Session revoked (401)', 16, height - 10, width - 32);
          } else {
            ctx.fillStyle = activeHint ? ink : muted;
            ctx.fillText(
              activeHint ?? 'Hover nodes to inspect · Click to simulate replay',
              16,
              height - 10,
              width - 32
            );
          }
        }
      } else {
        // Directed agent/robotics execution DAG with multi-color animated packets
        const nodes = [
          { x: width * 0.16, y: height * 0.46, label: 'Observe', color: violet },
          { x: width * 0.44, y: height * 0.24, label: 'Plan', color: rose },
          { x: width * 0.44, y: height * 0.68, label: 'Memory', color: gold },
          { x: width * 0.72, y: height * 0.46, label: 'Act', color: lime },
          { x: width * 0.88, y: height * 0.46, label: 'Check', color: violet },
        ];
        const edges: Array<[number, number]> = [
          [0, 1],
          [0, 2],
          [1, 3],
          [2, 3],
          [3, 4],
        ];

        edges.forEach(([fromIdx, toIdx], ei) => {
          const a = nodes[fromIdx]!;
          const b = nodes[toIdx]!;
          ctx.strokeStyle = subtle;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const prog = (t * 0.65 + ei * 0.23 + phaseOffset * 0.2) % 1;
          const px = a.x + (b.x - a.x) * prog;
          const py = a.y + (b.y - a.y) * prog;
          ctx.fillStyle = spectrum[ei % spectrum.length]!;
          ctx.beginPath();
          ctx.arc(px, py, compact ? 2.2 : 3.2, 0, Math.PI * 2);
          ctx.fill();
        });

        const bw = compact ? 26 : 58;
        const bh = compact ? 16 : 26;
        nodes.forEach((node, idx) => {
          const hover =
            pointer.active &&
            Math.abs(pointer.x - node.x) < bw * 0.7 &&
            Math.abs(pointer.y - node.y) < bh;
          const active = idx === 1 || idx === 3 || hover;
          ctx.fillStyle = bgFill;
          ctx.strokeStyle = active ? node.color : ink;
          ctx.lineWidth = active ? 1.5 : 1.2;
          ctx.beginPath();
          ctx.roundRect(node.x - bw / 2, node.y - bh / 2, bw, bh, 6);
          ctx.fill();
          ctx.stroke();

          if (!compact) {
            ctx.fillStyle = active ? node.color : ink;
            ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.x, node.y);
          }
        });
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';

        if (!compact) {
          ctx.fillStyle = muted;
          ctx.font = '10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText('Hover nodes or click to pulse runtime', 16, height - 10);
        }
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
      if (!compact) {
        replayTriggeredAt = (performance.now() - startTime) / 1000;
        setPulseCount(c => c + 1);
      }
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
  }, [schematicId, compact]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${compact ? '' : 'cursor-pointer'}`}
    />
  );
}
