import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  sparkle: boolean;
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

    const spawnBurst = (cx: number, cy: number, count = 18) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = 0.7 + Math.random() * 1.9;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.0 + Math.random() * 1.5,
          color,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.013,
          gravity: 0.025,
          drag: 0.96,
          sparkle: Math.random() > 0.45,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const initW = canvas.parentElement?.clientWidth || 800;
    const initH = canvas.parentElement?.clientHeight || 44;
    spawnBurst(initW * 0.34, initH * 0.5, 18);
    spawnBurst(initW * 0.66, initH * 0.5, 18);

    const loop = (time: number) => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 0;
      const h = parent ? parent.clientHeight : 0;

      ctx.clearRect(0, 0, w, h);

      if (w > 160 && time - lastBurst > 820) {
        // Focus bursts symmetrically around the left & right flanks of the center greeting
        const onLeft = Math.random() < 0.5;
        const cx = onLeft
          ? w * (0.24 + Math.random() * 0.16)
          : w * (0.6 + Math.random() * 0.16);
        const cy = h * (0.24 + Math.random() * 0.52);
        spawnBurst(cx, cy, 18);
        lastBurst = time;
      }

      particles = particles.filter((p) => p.alpha > 0.04);
      for (const p of particles) {
        p.px = p.x;
        p.py = p.y;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        const safeAlpha = Math.max(0, p.alpha);
        // Trailing streak
        ctx.globalAlpha = safeAlpha * 0.55;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.radius * 0.9;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Bright glowing tip
        const flicker = p.sparkle && Math.random() > 0.5 ? 0.45 : 1;
        ctx.globalAlpha = safeAlpha * flicker;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(loop);
    };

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
    const h = Math.min(window.innerHeight * 0.65, 520);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let particles: Particle[] = [];

    const explode = (cx: number, cy: number, count = 44, power = 1) => {
      const coreColor = colors[Math.floor(Math.random() * colors.length)];
      // Outer burst ring
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = (1.8 + Math.random() * 4.4) * power;
        const color = i % 3 === 0 ? '#FFFFFF' : i % 2 === 0 ? coreColor : colors[Math.floor(Math.random() * colors.length)];
        particles.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          radius: 1.6 + Math.random() * 2.2,
          color,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.009,
          gravity: 0.055,
          drag: 0.975,
          sparkle: Math.random() > 0.35,
        });
      }
      // Inner tight golden ring
      for (let i = 0; i < Math.floor(count * 0.4); i++) {
        const angle = (Math.PI * 2 * i) / Math.floor(count * 0.4);
        const speed = (1.1 + Math.random() * 1.4) * power;
        particles.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          radius: 1.4,
          color: '#FEF08A',
          alpha: 1,
          decay: 0.015,
          gravity: 0.04,
          drag: 0.96,
          sparkle: true,
        });
      }
    };

    explode(w * 0.28, h * 0.3, 40, 0.95);
    explode(w * 0.5, h * 0.2, 52, 1.12);
    explode(w * 0.72, h * 0.32, 40, 0.95);

    const t1 = window.setTimeout(() => {
      explode(w * 0.38, h * 0.34, 42, 1.0);
      explode(w * 0.62, h * 0.25, 42, 1.0);
    }, 340);

    const t2 = window.setTimeout(() => {
      explode(w * 0.5, h * 0.24, 50, 1.15);
    }, 700);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.px = p.x;
        p.py = p.y;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        const safeAlpha = Math.max(0, p.alpha);
        ctx.globalAlpha = safeAlpha * 0.5;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.radius * 0.85;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        const flicker = p.sparkle && Math.random() > 0.55 ? 0.35 : 1;
        ctx.globalAlpha = safeAlpha * flicker;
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
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[65vh] max-h-[520px] w-full"
      aria-hidden="true"
    />
  );
}
