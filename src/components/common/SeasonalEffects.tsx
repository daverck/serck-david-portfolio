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
  variant: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  secondaryColor: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  twinklePhase: number;
}

interface FireworkFlash {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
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

interface MeteorEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  decay: number;
  color: string;
}

interface FishEntity {
  x: number;
  y: number;
  vx: number;
  size: number;
  swimPhase: number;
  swimSpeed: number;
  alpha: number;
  colorIndex: number;
}

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
}

interface Star3D {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  colorIndex: number;
}

const PALETTES = {
  light: {
    snow: ['#64748b', '#0ea5e9', '#94a3b8'],
    fireworks: ['#0d9488', '#0284c7', '#d97706', '#e11d48', '#7c3aed'],
    aurora: ['#0d9488', '#0284c7', '#7c3aed', '#10b981'],
    christmas: ['#64748b', '#d97706', '#0ea5e9', '#dc2626', '#059669'],
    valentine: ['#e11d48', '#f43f5e', '#fb7185'],
    piday: ['#0d9488', '#0284c7', '#4f46e5', '#64748b'],
    aprilfools: ['#0d9488', '#0284c7', '#06b6d4', '#f59e0b'],
    easter: ['#a78bfa', '#34d399', '#fbbf24', '#f472b6', '#38bdf8'],
    rain: ['#0284c7', '#64748b', '#0ea5e9'],
    starfield: ['#334155', '#0284c7', '#0d9488', '#4f46e5'],
    petals: ['#f472b6', '#fb7185', '#fbcfe8', '#fda4af'],
    music: ['#4f46e5', '#0d9488', '#7c3aed', '#e11d48'],
    perseids: ['#0284c7', '#4f46e5', '#d97706'],
    fireflies: ['#0d9488', '#d97706', '#0ea5e9'],
    leaves: ['#d97706', '#ea580c', '#b45309', '#ca8a04'],
    halloween: ['#ea580c', '#d97706', '#7c3aed'],
    bat: '#334155',
  },
  dark: {
    snow: ['#ffffff', '#e0f2fe', '#ccfbf1'],
    fireworks: ['#2dd4bf', '#38bdf8', '#fbbf24', '#fb7185', '#a78bfa'],
    aurora: ['#2dd4bf', '#38bdf8', '#a78bfa', '#34d399'],
    christmas: ['#ffffff', '#fbbf24', '#e0f2fe', '#fb7185', '#34d399'],
    valentine: ['#fb7185', '#f43f5e', '#fda4af'],
    piday: ['#2dd4bf', '#38bdf8', '#818cf8', '#cbd5e1'],
    aprilfools: ['#2dd4bf', '#38bdf8', '#67e8f9', '#fbbf24'],
    easter: ['#c4b5fd', '#6ee7b7', '#fde047', '#f9a8d4', '#7dd3fc'],
    rain: ['#7dd3fc', '#94a3b8', '#bae6fd'],
    starfield: ['#ffffff', '#bae6fd', '#99f6e4', '#c7d2fe'],
    petals: ['#f9a8d4', '#fda4af', '#fbcfe8', '#f472b6'],
    music: ['#818cf8', '#2dd4bf', '#c084fc', '#fb7185'],
    perseids: ['#ffffff', '#bae6fd', '#fde68a'],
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

function drawFourPointStar(ctx: CanvasRenderingContext2D, size: number) {
  const inner = size * 0.28;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : inner;
    const angle = (Math.PI / 4) * i;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawEasterEgg(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.72, -size * 0.7, size * 0.82, size * 0.75, 0, size);
  ctx.bezierCurveTo(-size * 0.82, size * 0.75, -size * 0.72, -size * 0.7, 0, -size);
  ctx.fill();
}

function drawMusicNote(ctx: CanvasRenderingContext2D, size: number, beamed: boolean) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.42, size * 0.3, -0.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = Math.max(1.2, size * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.35, 0);
  ctx.lineTo(size * 0.35, -size * 1.35);

  if (beamed) {
    ctx.lineTo(size * 1.2, -size * 1.15);
    ctx.lineTo(size * 1.2, size * 0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(size * 0.86, size * 0.18, size * 0.42, size * 0.3, -0.35, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.quadraticCurveTo(size * 0.95, -size * 1.15, size * 0.85, -size * 0.6);
    ctx.stroke();
  }
}

function drawFish(ctx: CanvasRenderingContext2D, size: number, tailWag: number) {
  // Minimalist stylized fish facing +X
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.9, size * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Animated forked tail
  const wag = Math.sin(tailWag) * size * 0.22;
  ctx.beginPath();
  ctx.moveTo(-size * 0.75, 0);
  ctx.lineTo(-size * 1.35, -size * 0.42 + wag);
  ctx.lineTo(-size * 1.15, wag * 0.5);
  ctx.lineTo(-size * 1.35, size * 0.42 + wag);
  ctx.closePath();
  ctx.fill();
}

function drawRegularPolygon(ctx: CanvasRenderingContext2D, radius: number, sides: number) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
}

function drawPiGlyph(ctx: CanvasRenderingContext2D, size: number) {
  ctx.font = `600 ${Math.round(size * 2.2)}px "Inter Variable", Inter, Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('π', 0, 0);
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
    aurora: isCompact ? 16 : 30, // Subtle twinkling arctic stars
    christmas: isCompact ? 30 : 52,
    valentine: isCompact ? 14 : 24,
    piday: isCompact ? 16 : 28,
    aprilfools: isCompact ? 10 : 18, // Subtle rising bubbles
    easter: isCompact ? 18 : 30,
    rain: 0,
    starfield: 0,
    petals: isCompact ? 18 : 32,
    music: isCompact ? 12 : 22,
    perseids: isCompact ? 22 : 42, // Twinkling night stars
    fireflies: isCompact ? 18 : 30,
    leaves: isCompact ? 14 : 24,
    halloween: isCompact ? 16 : 26,
  };

  const count = counts[effect];
  const particles: DriftParticle[] = [];

  for (let i = 0; i < count; i++) {
    const isRising =
      effect === 'valentine' ||
      effect === 'halloween' ||
      effect === 'music' ||
      effect === 'aprilfools';
    const isStaticStar = effect === 'aurora' || effect === 'perseids';
    const isFirefly = effect === 'fireflies';

    particles.push({
      x: Math.random() * width,
      y: isStaticStar ? Math.random() * (height * 0.65) : Math.random() * height,
      size:
        effect === 'snow' || effect === 'christmas'
          ? 1.5 + Math.random() * 2.8
          : isStaticStar
            ? 1.0 + Math.random() * 1.8
            : effect === 'fireflies'
              ? 1.8 + Math.random() * 2.4
              : effect === 'aprilfools'
                ? 2.0 + Math.random() * 3.0
                : effect === 'music'
                  ? 6.5 + Math.random() * 4.5
                  : effect === 'easter'
                    ? 4.2 + Math.random() * 3.8
                    : effect === 'piday'
                      ? 7.5 + Math.random() * 5.5
                      : effect === 'leaves'
                      ? 5 + Math.random() * 5
                      : effect === 'petals'
                        ? 4.5 + Math.random() * 4.5
                        : effect === 'valentine'
                          ? 5 + Math.random() * 5
                          : 1.6 + Math.random() * 2.4,
      vx: isStaticStar
        ? 0
        : isFirefly
          ? (Math.random() - 0.5) * 18
          : effect === 'petals' || effect === 'leaves'
            ? 8 + Math.random() * 18
            : (Math.random() - 0.5) * 12,
      vy: isStaticStar
        ? 0
        : isFirefly
          ? (Math.random() - 0.5) * 14
          : isRising
            ? -(14 + Math.random() * 22)
            : effect === 'snow' || effect === 'christmas'
              ? 18 + Math.random() * 32
              : 22 + Math.random() * 28,
      alpha:
        effect === 'snow' || effect === 'christmas'
          ? 0.28 + Math.random() * 0.44
          : isStaticStar
            ? 0.25 + Math.random() * 0.5
            : effect === 'fireflies'
              ? 0.25 + Math.random() * 0.55
              : 0.24 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.6 + Math.random() * 1.4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 1.4,
      colorIndex: i,
      variant: i % 3,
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

function createFish(width: number, height: number): FishEntity[] {
  const count = width < 768 ? 5 : 9;
  return Array.from({ length: count }, (_, idx) => {
    const goingRight = idx % 2 === 0;
    return {
      x: Math.random() * width,
      y: height * (0.14 + Math.random() * 0.72),
      vx: (goingRight ? 1 : -1) * (24 + Math.random() * 32),
      size: 7 + Math.random() * 6,
      swimPhase: Math.random() * Math.PI * 2,
      swimSpeed: 5 + Math.random() * 3.5,
      alpha: 0.24 + Math.random() * 0.24,
      colorIndex: idx,
    };
  });
}

function createRainDrops(width: number, height: number): RainDrop[] {
  const count = width < 768 ? 38 : 72;
  return Array.from({ length: count }, () => ({
    x: Math.random() * (width + 160),
    y: Math.random() * height,
    length: 12 + Math.random() * 18,
    speed: 360 + Math.random() * 240,
    alpha: 0.16 + Math.random() * 0.24,
  }));
}

function createStarfield(width: number): Star3D[] {
  const count = width < 768 ? 55 : 110;
  return Array.from({ length: count }, (_, idx) => {
    const z = 0.08 + Math.random() * 0.92;
    return {
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z,
      prevZ: z,
      colorIndex: idx,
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
    let elapsed = 0;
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
    let fish = effect === 'aprilfools' ? createFish(width, height) : [];
    let rainDrops = effect === 'rain' ? createRainDrops(width, height) : [];
    let starfield = effect === 'starfield' ? createStarfield(width) : [];
    const meteors: MeteorEntity[] = [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    const flashes: FireworkFlash[] = [];
    let nextRocketCooldown = 0.25;
    let nextMeteorCooldown = 0.5;

    const spawnRocket = () => {
      const colors = isDark ? PALETTES.dark.fireworks : PALETTES.light.fireworks;
      const primaryIdx = Math.floor(Math.random() * colors.length);
      const secondaryIdx =
        (primaryIdx + 1 + Math.floor(Math.random() * (colors.length - 1))) % colors.length;
      const startX = width * (0.12 + Math.random() * 0.76);
      const startY = height + 12;
      rockets.push({
        x: startX,
        y: startY,
        prevX: startX,
        prevY: startY,
        vx: (Math.random() - 0.5) * 65,
        vy: -(height * (0.62 + Math.random() * 0.28)),
        targetY: height * (0.1 + Math.random() * 0.34),
        color: colors[primaryIdx],
        secondaryColor: colors[secondaryIdx],
      });
    };

    const explodeRocket = (rocket: FireworkRocket) => {
      const isCompact = width < 768;
      const outerCount = isCompact ? 38 : 64;
      const innerCount = isCompact ? 16 : 26;
      const scale = isCompact ? 0.8 : 1.15;

      // Soft radial bloom flash at detonation point
      flashes.push({
        x: rocket.x,
        y: rocket.y,
        radius: 10,
        maxRadius: (isCompact ? 68 : 115) + Math.random() * 35,
        alpha: isDark ? 0.42 : 0.28,
        color: rocket.color,
      });

      // Outer chrysanthemum burst ring
      for (let i = 0; i < outerCount; i++) {
        const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.14;
        const speed = (105 + Math.random() * 145) * scale;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          prevX: rocket.x,
          prevY: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: isDark ? 0.95 : 0.84,
          decay: 0.42 + Math.random() * 0.36,
          size: 2.0 + Math.random() * 2.1,
          color: rocket.color,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }

      // Contrasting inner core burst
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount + (Math.random() - 0.5) * 0.22;
        const speed = (45 + Math.random() * 75) * scale;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          prevX: rocket.x,
          prevY: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: isDark ? 0.95 : 0.85,
          decay: 0.55 + Math.random() * 0.4,
          size: 1.6 + Math.random() * 1.6,
          color: rocket.secondaryColor,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnMeteor = () => {
      const colors = isDark ? PALETTES.dark.perseids : PALETTES.light.perseids;
      const angle = Math.PI * (0.68 + Math.random() * 0.12); // Diagonal top-right to bottom-left
      const speed = 520 + Math.random() * 340;
      meteors.push({
        x: width * (0.25 + Math.random() * 0.85),
        y: height * (Math.random() * 0.32),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 75 + Math.random() * 90,
        alpha: isDark ? 0.88 : 0.68,
        decay: 0.9 + Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    const renderAurora = (palette: readonly string[]) => {
      const ribbonCount = 3;
      for (let r = 0; r < ribbonCount; r++) {
        const baseY = height * (0.09 + r * 0.085);
        const bandHeight = height * (0.18 + r * 0.04);
        const color = palette[r % palette.length];
        const nextColor = palette[(r + 1) % palette.length];

        ctx.save();
        ctx.beginPath();
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
          const x = (width / steps) * i;
          const wave =
            Math.sin(elapsed * (0.45 + r * 0.12) + i * 0.55 + r * 1.8) * 28 +
            Math.cos(elapsed * 0.25 + i * 0.35) * 16;
          const y = baseY + wave;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(width, baseY + bandHeight);
        ctx.lineTo(0, baseY + bandHeight);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - 30, 0, baseY + bandHeight);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.35, color);
        grad.addColorStop(0.68, nextColor);
        grad.addColorStop(1, 'transparent');

        ctx.globalAlpha = isDark ? 0.14 : 0.11;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }
    };

    const renderFrame = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);
      const palette = isDark ? PALETTES.dark : PALETTES.light;

      if (effect === 'fireworks') {
        nextRocketCooldown -= dt;
        if (nextRocketCooldown <= 0 && rockets.length < 5) {
          spawnRocket();
          if (Math.random() < 0.35 && rockets.length < 5) {
            spawnRocket();
          }
          nextRocketCooldown = 0.75 + Math.random() * 1.1;
        }

        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.radius += (f.maxRadius - f.radius) * Math.min(1, dt * 8);
          f.alpha -= dt * 1.6;
          if (f.alpha <= 0.01) {
            flashes.splice(i, 1);
            continue;
          }
          ctx.save();
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, f.color);
          grad.addColorStop(1, 'transparent');
          ctx.globalAlpha = Math.max(0, f.alpha);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.prevX = r.x;
          r.prevY = r.y;
          r.x += r.vx * dt;
          r.y += r.vy * dt;
          r.vy += 150 * dt;

          ctx.save();
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.globalAlpha = isDark ? 0.8 : 0.65;
          if (isDark) {
            ctx.shadowColor = r.color;
            ctx.shadowBlur = 10;
          }
          ctx.beginPath();
          ctx.moveTo(r.prevX - r.vx * 0.035, r.prevY - r.vy * 0.035);
          ctx.lineTo(r.x, r.y);
          ctx.stroke();

          ctx.fillStyle = isDark ? '#ffffff' : r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (r.y <= r.targetY || r.vy >= 0) {
            explodeRocket(r);
            rockets.splice(i, 1);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.prevX = s.x;
          s.prevY = s.y;
          s.vx *= Math.pow(0.955, dt * 60);
          s.vy = s.vy * Math.pow(0.955, dt * 60) + 85 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.alpha -= s.decay * dt;
          s.twinklePhase += dt * 18;

          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }

          const twinkle = s.alpha < 0.4 ? 0.6 + 0.4 * Math.sin(s.twinklePhase) : 1;
          const renderAlpha = Math.max(0, s.alpha * twinkle);

          ctx.save();
          ctx.globalAlpha = renderAlpha;
          ctx.strokeStyle = s.color;
          ctx.fillStyle = s.color;
          ctx.lineWidth = s.size * 0.85;
          ctx.lineCap = 'round';
          if (isDark) {
            ctx.shadowColor = s.color;
            ctx.shadowBlur = 8;
          }
          ctx.beginPath();
          ctx.moveTo(s.prevX - s.vx * 0.022, s.prevY - s.vy * 0.022);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (effect === 'rain') {
        const colors = palette.rain;
        for (let i = 0; i < rainDrops.length; i++) {
          const d = rainDrops[i];
          const windX = -0.22 * d.speed;
          d.x += windX * dt;
          d.y += d.speed * dt;

          if (d.y > height + 20 || d.x < -30) {
            d.y = -20 - Math.random() * 40;
            d.x = Math.random() * (width + 180);
          }

          ctx.save();
          ctx.globalAlpha = d.alpha;
          ctx.strokeStyle = colors[i % colors.length];
          ctx.lineWidth = 1.1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.length * 0.22, d.y + d.length);
          ctx.stroke();
          ctx.restore();
        }
      } else if (effect === 'starfield') {
        const colors = palette.starfield;
        const cx = width * 0.5;
        const cy = height * 0.5;
        const focal = Math.min(width, height) * 0.65;

        for (let i = 0; i < starfield.length; i++) {
          const s = starfield[i];
          s.prevZ = s.z;
          s.z -= dt * 0.22;

          if (s.z <= 0.04) {
            s.x = (Math.random() - 0.5) * 2;
            s.y = (Math.random() - 0.5) * 2;
            s.z = 1;
            s.prevZ = 1;
            continue;
          }

          const sx = cx + (s.x / s.z) * focal;
          const sy = cy + (s.y / s.z) * focal;
          const px = cx + (s.x / s.prevZ) * focal;
          const py = cy + (s.y / s.prevZ) * focal;

          if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
            s.x = (Math.random() - 0.5) * 2;
            s.y = (Math.random() - 0.5) * 2;
            s.z = 1;
            s.prevZ = 1;
            continue;
          }

          const depth = 1 - s.z;
          const radius = 0.6 + depth * 1.9;
          const color = colors[s.colorIndex % colors.length];

          ctx.save();
          ctx.globalAlpha = (isDark ? 0.2 : 0.15) + depth * (isDark ? 0.65 : 0.45);
          ctx.strokeStyle = color;
          ctx.fillStyle = color;
          ctx.lineWidth = radius;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(sx, sy, radius * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        if (effect === 'aurora') {
          renderAurora(palette.aurora);
        }

        const colors = palette[effect];
        const isStaticStar = effect === 'aurora' || effect === 'perseids';

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.phaseSpeed * dt;
          p.rotation += p.rotationSpeed * dt;

          if (!isStaticStar) {
            if (effect === 'fireflies') {
              p.x += (p.vx + Math.sin(p.phase) * 14) * dt;
              p.y += (p.vy + Math.cos(p.phase * 0.8) * 12) * dt;
              if (p.x < -10) p.x = width + 10;
              if (p.x > width + 10) p.x = -10;
              if (p.y < -10) p.y = height + 10;
              if (p.y > height + 10) p.y = -10;
            } else {
              const sway = Math.sin(p.phase) * (effect === 'snow' || effect === 'christmas' ? 16 : 26);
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
          }

          const color = colors[p.colorIndex % colors.length];
          const pulseAlpha =
            effect === 'fireflies' || isStaticStar
              ? p.alpha * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(p.phase * 1.6)))
              : p.alpha;

          ctx.save();
          ctx.globalAlpha = pulseAlpha;
          ctx.fillStyle = color;
          ctx.strokeStyle = color;
          ctx.translate(p.x, p.y);
          if (effect !== 'music' && effect !== 'aprilfools') {
            ctx.rotate(p.rotation);
          }

          if (effect === 'snow' || effect === 'halloween' || isStaticStar) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (effect === 'christmas') {
            if (p.variant === 0) {
              // Twinkling golden/festive 4-point star
              if (isDark) {
                ctx.shadowColor = color;
                ctx.shadowBlur = 8;
              }
              drawFourPointStar(ctx, p.size * 2.1);
            } else {
              ctx.beginPath();
              ctx.arc(0, 0, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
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
          } else if (effect === 'easter') {
            if (p.variant === 0) {
              drawEasterEgg(ctx, p.size);
            } else {
              ctx.fillRect(-p.size * 0.55, -p.size * 0.3, p.size * 1.1, p.size * 0.6);
            }
          } else if (effect === 'music') {
            drawMusicNote(ctx, p.size, p.variant === 0);
          } else if (effect === 'piday') {
            ctx.lineWidth = 1.2;
            if (p.variant === 0) {
              drawPiGlyph(ctx, p.size);
            } else if (p.variant === 1) {
              ctx.beginPath();
              ctx.arc(0, 0, p.size, 0, Math.PI * 2);
              ctx.stroke();
            } else {
              drawRegularPolygon(ctx, p.size * 1.05, p.colorIndex % 2 === 0 ? 3 : 6);
            }
          } else if (effect === 'aprilfools') {
            // Subtle rising air bubbles
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.restore();
        }

        if (effect === 'perseids') {
          nextMeteorCooldown -= dt;
          if (nextMeteorCooldown <= 0 && meteors.length < 3) {
            spawnMeteor();
            nextMeteorCooldown = 0.8 + Math.random() * 1.6;
          }

          for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            m.alpha -= m.decay * dt;

            if (m.alpha <= 0.02 || m.x < -120 || m.y > height + 120) {
              meteors.splice(i, 1);
              continue;
            }

            const speed = Math.hypot(m.vx, m.vy) || 1;
            const tailX = m.x - (m.vx / speed) * m.length;
            const tailY = m.y - (m.vy / speed) * m.length;

            ctx.save();
            const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
            grad.addColorStop(0, m.color);
            grad.addColorStop(1, 'transparent');

            ctx.globalAlpha = Math.max(0, m.alpha);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.0;
            ctx.lineCap = 'round';
            if (isDark) {
              ctx.shadowColor = m.color;
              ctx.shadowBlur = 10;
            }
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            ctx.fillStyle = isDark ? '#ffffff' : m.color;
            ctx.beginPath();
            ctx.arc(m.x, m.y, 1.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        if (effect === 'aprilfools') {
          const fishColors = palette.aprilfools;
          for (let i = 0; i < fish.length; i++) {
            const f = fish[i];
            f.swimPhase += f.swimSpeed * dt;
            f.x += f.vx * dt;
            f.y += Math.sin(f.swimPhase * 0.45) * 10 * dt;

            if (f.vx > 0 && f.x > width + 36) {
              f.x = -36;
              f.y = height * (0.14 + Math.random() * 0.72);
            } else if (f.vx < 0 && f.x < -36) {
              f.x = width + 36;
              f.y = height * (0.14 + Math.random() * 0.72);
            }

            ctx.save();
            ctx.globalAlpha = f.alpha;
            ctx.fillStyle = fishColors[f.colorIndex % fishColors.length];
            ctx.translate(f.x, f.y);
            if (f.vx < 0) ctx.scale(-1, 1);
            drawFish(ctx, f.size, f.swimPhase);
            ctx.restore();
          }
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
      if (effect === 'halloween') bats = createBats(width, height);
      if (effect === 'aprilfools') fish = createFish(width, height);
      if (effect === 'rain') rainDrops = createRainDrops(width, height);
      if (effect === 'starfield') starfield = createStarfield(width);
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
