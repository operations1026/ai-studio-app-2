import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
}

interface TopBarCrackersProps {
  colors: string[];
}

export function TopBarCrackers({ colors }: TopBarCrackersProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let particles: Particle[] = [];
    let lastBurst = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (cx: number, cy: number, count = 16) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 0.6 + Math.random() * 1.45;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.1 + Math.random() * 1.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          gravity: 0.022,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const loop = (time: number) => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 0;
      const h = parent ? parent.clientHeight : 0;

      ctx.clearRect(0, 0, w, h);

      if (w > 120 && time - lastBurst > 950) {
        // Burst crackers near the center band around the festival greeting
        const bandMin = w * 0.25;
        const bandMax = w * 0.75;
        const cx = bandMin + Math.random() * (bandMax - bandMin);
        const cy = h * (0.25 + Math.random() * 0.5);
        spawnBurst(cx, cy, 14);
        lastBurst = time;
      }

      particles = particles.filter((p) => p.alpha > 0.04);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(loop);
    };

    // Initial immediate crackers burst
    const initW = canvas.parentElement?.clientWidth || 600;
    const initH = canvas.parentElement?.clientHeight || 36;
    spawnBurst(initW * 0.42, initH * 0.5, 16);
    spawnBurst(initW * 0.58, initH * 0.5, 16);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [colors]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

interface FestivalBurstOverlayProps {
  colors: string[];
  burstTrigger: number;
}

export function FestivalBurstOverlay({ colors, burstTrigger }: FestivalBurstOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstTrigger <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = Math.min(window.innerHeight * 0.6, 460);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let particles: Particle[] = [];

    const explode = (cx: number, cy: number, count = 36) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          radius: 1.8 + Math.random() * 2.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          gravity: 0.055,
        });
      }
    };

    explode(w * 0.3, h * 0.28, 34);
    explode(w * 0.5, h * 0.22, 42);
    explode(w * 0.7, h * 0.3, 34);

    const t1 = window.setTimeout(() => {
      explode(w * 0.42, h * 0.34, 34);
      explode(w * 0.6, h * 0.26, 34);
    }, 380);

    const t2 = window.setTimeout(() => {
      explode(w * 0.5, h * 0.24, 38);
    }, 760);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, w, h);
    };
  }, [burstTrigger, colors]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[60vh] max-h-[460px] w-full"
      aria-hidden="true"
    />
  );
}
