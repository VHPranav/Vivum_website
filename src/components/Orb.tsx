"use client";

import { useEffect, useRef } from "react";

/**
 * Small animated "orb": dots spread over a slowly turning sphere, drawn on a canvas.
 * Our own lightweight take on a particle orb (no third-party library). Still frame when the
 * visitor prefers reduced motion; pauses when the tab is hidden.
 */
export function Orb({ size = 36, color = "#14254a", dots = 140, className = "" }: { size?: number; color?: string; dots?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Even spread over a sphere (golden-angle spiral).
    const pts = Array.from({ length: dots }, (_, i) => {
      const y = 1 - (i / (dots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
    });
    const R = size * 0.4;
    const c = size / 2;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t0 = performance.now();

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, size, size);
      const ay = t * 0.6, ax = 0.35 + Math.sin(t * 0.4) * 0.15;
      const breathe = 1 + Math.sin(t * 1.6) * 0.04;
      ctx.fillStyle = color;
      for (const [x0, y0, z0] of pts) {
        const x1 = x0 * Math.cos(ay) + z0 * Math.sin(ay);
        const z1 = -x0 * Math.sin(ay) + z0 * Math.cos(ay);
        const y1 = y0 * Math.cos(ax) - z1 * Math.sin(ax);
        const z2 = y0 * Math.sin(ax) + z1 * Math.cos(ax);
        const depth = (z2 + 1) / 2; // 0 back, 1 front
        ctx.globalAlpha = 0.18 + depth * 0.82;
        const s = (0.45 + depth * 0.75) * (size / 36);
        ctx.beginPath();
        ctx.arc(c + x1 * R * breathe, c + y1 * R * breathe, s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!still) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        t0 = performance.now() - 1000;
        raf = requestAnimationFrame(draw);
      }
    };
    raf = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [size, color, dots]);

  return <canvas ref={ref} aria-hidden="true" style={{ width: size, height: size }} className={className} />;
}
