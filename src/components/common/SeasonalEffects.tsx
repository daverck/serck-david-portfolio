import React, { useEffect, useRef } from 'react';
import { useSeasonal } from '../../context/SeasonalContext';
import type { ActiveSeasonalEffect } from '../../utils/seasonal';

interface DriftParticle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  phaseSpeed: number;
  rotation: number;
  rotationSpeed: number;
  colorIndex: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface BatEntity {
  x: number;
  y: number;
  vx: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  alpha: number;
}

const PALETTES = {
  light: {
    snow: ['#64748b', '#0ea5e9', '#94a3b8'],
    fireworks: ['#0d9488', '#0284c7', '#d97706', '#e11d48', '#7c3aed'],
    valentine: ['#e11d48', '#f43f5e', '#fb7185'],
    petals: ['#f472b6', '#fb7185', '#fbcfe8', '#fda4af'],
    fireflies: ['#0d9488', '#d97706', '#0ea5e9'],
    leaves: ['#d97706', '#ea580c', '#b45309', '#ca8a04'],
    halloween: ['#ea580c', '#d97706', '#7c3aed'],
    bat: '#334155',
  },
  dark: {
    snow: ['#ffffff', '#e0f2fe', '#ccfbf1'],
    fireworks: ['#2dd4bf', '#38bdf8', '#fbbf24', '#fb7185', '#a78bfa'],
    valentine: ['#fb7185', '#f43f5e', '#fda4af'],
    petals: ['#f9a8d4', '#fda4af', '#fbcfe8', '#f472b6'],
    fireflies: ['#fde047', '#2dd4bf', '#38bdf8'],
    leaves: ['#f59e0b', '#fb923c', '#f97316', '#eab308'],
    halloween: ['#fb923c', '#f59e0b', '#a78bfa'],
    bat: '#cbd5e1',
  },
} as const;

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size * 0.55, -size * 0.35, -size, size * 0.25, 0, size);
  ctx.bezierCurveTo(size, size * 0.25, size * 0.55, -size * 0.35, 0, size * 0.3);
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.85, size * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawLeaf(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.85, -size * 0.2, 0, size);
  ctx.quadraticCurveTo(-size * 0.85, -size * 0.2, 0, -size);
  ctx.fill();
}

function drawBat(ctx: CanvasRenderingContext2D, size: number, wingAngle: number) {
  const wingY = Math.sin(wingAngle) * size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-size * 0.55, -size * 0.5 + wingY, -size, wingY);
  ctx.quadraticCurveTo(-size * 0.55, size * 0.15 + wingY * 0.4, -size * 0.22, size * 0.2);
  ctx.lineTo(0, size * 0.32);
  ctx.lineTo(size * 0.22, size * 0.2);
  ctx.quadraticCurveTo(size * 0.55, size * 0.15 + wingY * 0.4, size, wingY);
  ctx.quadraticCurveTo(size * 0.55, -size * 0.5 + wingY, 0, 0);
  ctx.fill();
}

function createDriftParticles(
  effect: ActiveSeasonalEffect,
  width: number,
  height: number
): DriftParticle[] {
  const isCompact = width < 768;
  const counts: Record<ActiveSeasonalEffect, number> = {
    snow: isCompact ? 32 : 58,
    fireworks: 0,
    valentine: isCompact ? 14 : 24,
    petals: isCompact ? 18 : 32,
    fireflies: isCompact ? 18 : 30,
    leaves: isCompact ? 14 : 24,
    halloween: isCompact ? 16 : 26,
  };

  const count = counts[effect];
  const particles: DriftParticle[] = [];

  for (let i = 0; i < count; i++) {
    const isRising = effect === 'valentine' || effect === 'halloween';
    const isFirefly = effect === 'fireflies';

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size:
        effect === 'snow'
          ? 1.5 + Math.random() * 2.8
          : effect === 'fireflies'
            ? 1.8 + Math.random() * 2.4
            : effect === 'leaves'
              ? 5 + Math.random() * 5
              : effect === 'petals'
                ? 4.5 + Math.random() * 4.5
                : effect === 'valentine'
                  ? 5 + Math.random() * 5
                  : 1.6 + Math.random() * 2.4,
      vx: isFirefly
        ? (Math.random() - 0.5) * 18
        : effect === 'petals' || effect === 'leaves'
          ? 8 + Math.random() * 18
          : (Math.random() - 0.5) * 12,
      vy: isFirefly
        ? (Math.random() - 0.5) * 14
        : isRising
          ? -(14 + Math.random() * 22)
          : effect === 'snow'
            ? 20 + Math.random() * 34
            : 22 + Math.random() * 28,
      alpha:
        effect === 'snow'
          ? 0.28 + Math.random() * 0.42
          : effect === 'fireflies'
            ? 0.25 + Math.random() * 0.55
            : 0.22 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.6 + Math.random() * 1.4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 1.4,
      colorIndex: i,
    });
  }

  return particles;
}

function createBats(width: number, height: number): BatEntity[] {
  const count = width < 768 ? 3 : 5;
  return Array.from({ length: count }, (_, idx) => {
    const goingRight = idx % 2 === 0;
    return {
      x: Math.random() * width,
      y: height * (0.08 + Math.random() * 0.34),
      vx: (goingRight ? 1 : -1) * (35 + Math.random() * 30),
      size: 7 + Math.random() * 5,
      wingPhase: Math.random() * Math.PI * 2,
      wingSpeed: 7 + Math.random() * 4,
      alpha: 0.22 + Math.random() * 0.2,
    };
  });
}

export const SeasonalEffects: React.FC = () => {
  const { effect, enabled } = useSeasonal();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || effect === 'none') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.classList.contains('dark');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let particles = createDriftParticles(effect, width, height);
    let bats = effect === 'halloween' ? createBats(width, height) : [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    let nextRocketCooldown = 0.6;

    const spawnRocket = () => {
      const colors = isDark ? PALETTES.dark.fireworks : PALETTES.light.fireworks;
      const color = colors[Math.floor(Math.random() * colors.length)];
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height + 10,
        vx: (Math.random() - 0.5) * 45,
        vy: -(height * (0.48 + Math.random() * 0.24)),
        targetY: height * (0.14 + Math.random() * 0.34),
        color,
      });
    };

    const explodeRocket = (rocket: FireworkRocket) => {
      const sparkCount = width < 768 ? 22 : 34;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.2;
        const speed = 45 + Math.random() * 115;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: isDark ? 0.85 : 0.72,
          decay: 0.55 + Math.random() * 0.45,
          size: 1.5 + Math.random() * 1.8,
          color: rocket.color,
        });
      }
    };

    const renderFrame = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);
      const palette = isDark ? PALETTES.dark : PALETTES.light;

      if (effect === 'fireworks') {
        nextRocketCooldown -= dt;
        if (nextRocketCooldown <= 0 && rockets.length < 3) {
          spawnRocket();
          nextRocketCooldown = 1.6 + Math.random() * 2.2;
        }

        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.x += r.vx * dt;
          r.y += r.vy * dt;
          r.vy += 120 * dt;

          ctx.save();
          ctx.globalAlpha = isDark ? 0.75 : 0.6;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (r.y <= r.targetY || r.vy >= 0) {
            explodeRocket(r);
            rockets.splice(i, 1);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.vx *= Math.pow(0.96, dt * 60);
          s.vy = s.vy * Math.pow(0.96, dt * 60) + 65 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.alpha -= s.decay * dt;

          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, s.alpha);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        const colors = palette[effect];
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.phaseSpeed * dt;
          p.rotation += p.rotationSpeed * dt;

          if (effect === 'fireflies') {
            p.x += (p.vx + Math.sin(p.phase) * 14) * dt;
            p.y += (p.vy + Math.cos(p.phase * 0.8) * 12) * dt;
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
            if (p.y < -10) p.y = height + 10;
            if (p.y > height + 10) p.y = -10;
          } else {
            const sway = Math.sin(p.phase) * (effect === 'snow' ? 16 : 26);
            p.x += (p.vx + sway) * dt;
            p.y += p.vy * dt;

            if (p.vy > 0 && p.y > height + 16) {
              p.y = -14;
              p.x = Math.random() * width;
            } else if (p.vy < 0 && p.y < -16) {
              p.y = height + 14;
              p.x = Math.random() * width;
            }
            if (p.x > width + 20) p.x = -16;
            if (p.x < -20) p.x = width + 16;
          }

          const color = colors[p.colorIndex % colors.length];
          const pulseAlpha =
            effect === 'fireflies' ? p.alpha * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase * 1.6))) : p.alpha;

          ctx.save();
          ctx.globalAlpha = pulseAlpha;
          ctx.fillStyle = color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (effect === 'snow' || effect === 'halloween') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (effect === 'fireflies') {
            ctx.shadowColor = color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (effect === 'valentine') {
            drawHeart(ctx, p.size);
          } else if (effect === 'petals') {
            drawPetal(ctx, p.size);
          } else if (effect === 'leaves') {
            drawLeaf(ctx, p.size);
          }

          ctx.restore();
        }

        if (effect === 'halloween') {
          for (let i = 0; i < bats.length; i++) {
            const b = bats[i];
            b.wingPhase += b.wingSpeed * dt;
            b.x += b.vx * dt;
            b.y += Math.sin(b.wingPhase * 0.4) * 14 * dt;

            if (b.vx > 0 && b.x > width + 30) {
              b.x = -30;
              b.y = height * (0.08 + Math.random() * 0.34);
            } else if (b.vx < 0 && b.x < -30) {
              b.x = width + 30;
              b.y = height * (0.08 + Math.random() * 0.34);
            }

            ctx.save();
            ctx.globalAlpha = b.alpha;
            ctx.fillStyle = palette.bat;
            ctx.translate(b.x, b.y);
            drawBat(ctx, b.size, b.wingPhase);
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const start = () => {
      if (document.hidden) return;
      cancelAnimationFrame(rafId);
      lastTime = 0;
      rafId = requestAnimationFrame(renderFrame);
    };

    const stop = () => {
      cancelAnimationFrame(rafId);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const onResize = () => {
      resize();
      particles = createDriftParticles(effect, width, height);
      if (effect === 'halloween') {
        bats = createBats(width, height);
      }
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize, { passive: true });
    start();

    return () => {
      stop();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
    };
  }, [effect, enabled]);

  if (!enabled || effect === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[5] select-none"
    />
  );
};
