'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { WaveAnimationProps } from '@/types';

export type { WaveAnimationProps };

const WAVE_COLOR_STOPS = ['#1d4ed8', '#7e22ce', '#fe8497', '#facc15', '#65a30d'] as const;

/**
 * Renders the Three.js particle wave backdrop used in the home hero section.
 */
export function WaveAnimation({
  width,
  height,
  pointSize = 1.5,
  waveSpeed = 2.0,
  waveIntensity = 8.0,
  gridDistance = 5,
  className = '',
}: WaveAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposeScene: (() => void) | null = null;
    let waitObserver: ResizeObserver | null = null;
    let remountRaf: number | null = null;
    let activeIsCompact: boolean | null = null;
    let effectAlive = true;

    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(max-width: 639px)')
        : null;

    const getIsCompact = (w: number) => (mq ? mq.matches : w < 640);

    const mountScene = () => {
      if (!effectAlive) return false;
      const containerRect = container.getBoundingClientRect();
      const w = width || containerRect.width;
      const h = height || containerRect.height;

      if (w <= 0 || h <= 0) return false;

      const isCompact = getIsCompact(w);
      activeIsCompact = isCompact;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fov = isCompact ? 55 : 60;
      const fovRad = (fov / 2) * (Math.PI / 180);
      const dist = h / 2 / Math.tan(fovRad);
      const timer = new THREE.Timer();
      timer.connect(document);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: (window.devicePixelRatio || 1) < 2,
          alpha: true,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false,
        });
        renderer.setSize(w, h);
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(dpr);
      } catch {
        timer.dispose();
        return true;
      }

      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      container.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(fov, w / h, 1, isCompact ? 2600 : dist * 2);
      if (isCompact) {
        // Gentle elevated perspective so multiple rolling wave ridges are visible on portrait mobile
        camera.position.set(0, 78, dist * 0.92);
        camera.lookAt(0, -18, 0);
      } else {
        camera.position.set(0, 0, dist);
      }

      const scene = new THREE.Scene();
      const geo = new THREE.BufferGeometry();
      const positions: number[] = [];
      const colors: number[] = [];

      const effectiveGridDistance = isCompact ? 6 : gridDistance;
      const effectivePointSize = isCompact ? 2.2 : pointSize;
      const gridWidth = isCompact ? Math.max(w * 2.4, 720) : Math.max(w * 2, 400);
      const depth = isCompact ? 680 : Math.max(h * 2, 400);
      const colorStops = WAVE_COLOR_STOPS.map(hex => new THREE.Color(hex));

      for (let x = 0; x < gridWidth; x += effectiveGridDistance) {
        for (let z = 0; z < depth; z += effectiveGridDistance) {
          positions.push(-gridWidth / 2 + x, isCompact ? -36 : -30, -depth / 2 + z);

          const rawProgress = x / gridWidth;
          const xProgress = isCompact
            ? Math.min(1, Math.max(0, 0.14 + (rawProgress - 0.18) * 1.35))
            : rawProgress;
          const colorIndex = xProgress * (colorStops.length - 1);
          const color1 = colorStops[Math.floor(colorIndex)];
          const color2 = colorStops[Math.ceil(colorIndex)];
          const mixRatio = colorIndex - Math.floor(colorIndex);

          if (color1 !== undefined && color2 !== undefined) {
            const finalColor = new THREE.Color().lerpColors(color1, color2, mixRatio);
            colors.push(finalColor.r, finalColor.g, finalColor.b);
          }
        }
      }

      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geo.computeBoundingSphere();

      const mat = isCompact
        ? new THREE.ShaderMaterial({
            uniforms: {
              u_time: { value: 0.0 },
              u_point_size: { value: effectivePointSize * dpr },
            },
            vertexShader: `
              precision mediump float;
              uniform float u_time;
              uniform float u_point_size;
              attribute vec3 color;
              varying vec3 vColor;
              varying float vDepthFade;

              void main() {
                vec3 p = position;
                float w1 = sin(p.x * 0.015 + u_time * ${waveSpeed.toFixed(1)}) * 18.0;
                float w2 = cos(p.z * 0.019 + u_time * ${(waveSpeed * 0.85).toFixed(2)}) * 16.0;
                float w3 = sin((p.x - p.z * 0.8) * 0.028 - u_time * ${(waveSpeed * 1.15).toFixed(2)}) * 8.0;
                p.y += w1 + w2 + w3;

                vColor = color;
                // Gently fade the far horizon and near edge (edge0 < edge1 per GLSL spec)
                float farFade = smoothstep(-350.0, -140.0, p.z);
                float nearFade = 1.0 - smoothstep(200.0, 350.0, p.z);
                vDepthFade = farFade * nearFade;

                vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
                gl_PointSize = u_point_size * clamp(420.0 / max(120.0, -mvPos.z), 0.65, 1.45);
                gl_Position = projectionMatrix * mvPos;
              }
            `,
            fragmentShader: `
              precision mediump float;
              varying vec3 vColor;
              varying float vDepthFade;

              void main() {
                float d = length(gl_PointCoord - vec2(0.5));
                if (d > 0.5) discard;
                float alpha = (1.0 - smoothstep(0.15, 0.5, d)) * vDepthFade;
                gl_FragColor = vec4(vColor, alpha);
              }
            `,
            transparent: true,
            depthWrite: false,
            depthTest: true,
          })
        : new THREE.ShaderMaterial({
            uniforms: {
              u_time: { value: 0.0 },
              u_point_size: { value: effectivePointSize * dpr },
              u_maxX: { value: gridWidth / 4 },
            },
            vertexShader: `
              #define M_PI 3.1415926535897932384626433832795
              precision mediump float;
              uniform float u_time;
              uniform float u_point_size;
              uniform float u_maxX;
              attribute vec3 color;
              varying vec3 vColor;

              void main() {
                vec3 p = position;
                float factor = abs(p.x) / u_maxX;
                p.y += (
                  cos(p.x / M_PI * ${waveIntensity.toFixed(1)} + u_time * ${waveSpeed.toFixed(1)}) +
                  sin(p.z / M_PI * ${waveIntensity.toFixed(1)} + u_time * ${waveSpeed.toFixed(1)})
                ) * 50.0 * factor;
                vColor = color;
                gl_PointSize = u_point_size;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
              }
            `,
            fragmentShader: `
              precision mediump float;
              varying vec3 vColor;

              void main() {
                gl_FragColor = vec4(vColor, 1.0);
              }
            `,
            transparent: false,
            depthWrite: true,
            depthTest: true,
          });

      const mesh = new THREE.Points(geo, mat);
      scene.add(mesh);

      let isMounted = true;
      let animationId: number | null = null;
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const renderFrame = (timestamp?: number) => {
        if (!isMounted) return;
        timer.update(timestamp);
        if (mat.uniforms.u_time) {
          mat.uniforms.u_time.value = timer.getElapsed();
        }
        try {
          renderer.render(scene, camera);
          if (!prefersReducedMotion) {
            animationId = requestAnimationFrame(renderFrame);
          }
        } catch {
          animationId = null;
        }
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        if (animationId !== null) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      };

      const handleContextRestored = () => {
        if (isMounted) {
          renderFrame();
        }
      };

      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

      renderFrame();

      let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
      const handleResize = () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {
          if (!effectAlive) return;
          const rect = container.getBoundingClientRect();
          const newW = width || rect.width;
          const newH = height || rect.height;

          if (newW <= 0 || newH <= 0) return;

          if (getIsCompact(newW) !== activeIsCompact) {
            scheduleRemount();
            return;
          }

          const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
          renderer.setPixelRatio(nextDpr);
          if (mat.uniforms.u_point_size) {
            mat.uniforms.u_point_size.value = effectivePointSize * nextDpr;
          }
          if (prefersReducedMotion) {
            renderer.render(scene, camera);
          }
        }, 100);
      };

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
      resizeObserver?.observe(container);

      disposeScene = () => {
        isMounted = false;

        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeObserver?.disconnect();

        if (animationId !== null) {
          cancelAnimationFrame(animationId);
        }

        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }

        timer.dispose();
        scene.remove(mesh);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };

      return true;
    };

    const ensureMounted = () => {
      if (!effectAlive) return;
      if (!mountScene() && typeof ResizeObserver !== 'undefined') {
        waitObserver?.disconnect();
        waitObserver = new ResizeObserver(() => {
          if (mountScene()) {
            waitObserver?.disconnect();
            waitObserver = null;
          }
        });
        waitObserver.observe(container);
      }
    };

    const scheduleRemount = () => {
      if (!effectAlive) return;
      if (remountRaf !== null) {
        cancelAnimationFrame(remountRaf);
      }
      waitObserver?.disconnect();
      waitObserver = null;
      disposeScene?.();
      disposeScene = null;
      activeIsCompact = null;
      remountRaf = requestAnimationFrame(() => {
        remountRaf = null;
        ensureMounted();
      });
    };

    ensureMounted();

    mq?.addEventListener('change', scheduleRemount);

    return () => {
      effectAlive = false;
      mq?.removeEventListener('change', scheduleRemount);
      if (remountRaf !== null) {
        cancelAnimationFrame(remountRaf);
      }
      waitObserver?.disconnect();
      disposeScene?.();
    };
  }, [width, height, pointSize, waveSpeed, waveIntensity, gridDistance]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`h-full w-full ${className}`}
      style={{
        width: width ? `${width}px` : '100%',
        height: height ? `${height}px` : '100%',
      }}
    />
  );
}
