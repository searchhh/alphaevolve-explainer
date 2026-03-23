'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useInView } from 'framer-motion';
import { usePixelCanvas } from '@/lib/usePixelCanvas';

const PX = 4;
const COLORS = ['#00ff41', '#00d4ff', '#ff6b35', '#ffffff'];
const CANVAS_W = 760;
const CANVAS_H = 460;

interface DotData {
  gx: number;
  gy: number;
  color: string;
}

interface IslandConfig {
  cx: number;
  cy: number;
  label: string;
}

const ISLAND_CONFIGS: IslandConfig[] = [
  { cx: 100, cy: 150, label: 'ISLAND 1' },
  { cx: 290, cy: 100, label: 'ISLAND 2' },
  { cx: 480, cy: 150, label: 'ISLAND 3' },
  { cx: 660, cy: 100, label: 'ISLAND 4' },
  { cx: 380, cy: 340, label: 'ISLAND 5' },
];

interface MigrationState {
  fromIsland: number;
  toIsland: number;
  dotIdx: number;
  progress: number;
  color: string;
  sx: number;
  sy: number;
  ex: number;
  ey: number;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function createIslandDots(rand: () => number): DotData[] {
  const dots: DotData[] = [];
  for (let gy = 0; gy < 4; gy++) {
    for (let gx = 0; gx < 4; gx++) {
      if (rand() > 0.25) {
        dots.push({
          gx,
          gy,
          color: COLORS[Math.floor(rand() * COLORS.length)],
        });
      }
    }
  }
  return dots;
}

function dotScreenPos(
  island: IslandConfig,
  dot: DotData
): [number, number] {
  const spacing = 22;
  const gridW = 3 * spacing;
  const ox = island.cx - gridW / 2;
  const oy = island.cy - gridW / 2;
  return [
    Math.round(ox + dot.gx * spacing),
    Math.round(oy + dot.gy * spacing),
  ];
}

export default function PopulationIslands() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, margin: '-50px' });
  const inViewRef = useRef(false);
  const islandsRef = useRef<DotData[][] | null>(null);
  const migrationRef = useRef<MigrationState | null>(null);

  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    const rand = seededRandom(42);
    islandsRef.current = ISLAND_CONFIGS.map(() => createIslandDots(rand));
  }, []);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, frame: number, w: number, h: number) => {
      if (!inViewRef.current || !islandsRef.current) return;

      ctx.clearRect(0, 0, w, h);
      const islands = islandsRef.current;

      // Draw each island
      for (let i = 0; i < ISLAND_CONFIGS.length; i++) {
        const cfg = ISLAND_CONFIGS[i];
        const dots = islands[i];

        // Island border
        const iw = 100;
        const ih = 100;
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.strokeRect(
          Math.round(cfg.cx - iw / 2),
          Math.round(cfg.cy - ih / 2),
          iw,
          ih
        );

        // Island label
        ctx.fillStyle = '#666';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          cfg.label,
          Math.round(cfg.cx),
          Math.round(cfg.cy - ih / 2 - 10)
        );

        // Draw dots
        for (const dot of dots) {
          const [dx, dy] = dotScreenPos(cfg, dot);
          ctx.fillStyle = dot.color;
          ctx.fillRect(dx, dy, PX * 2, PX * 2);
        }
      }

      // Start new migration periodically
      if (!migrationRef.current && frame % 36 === 0 && frame > 12) {
        const srcIdx = Math.floor(Math.random() * 5);
        const srcDots = islands[srcIdx];
        if (srcDots.length > 3) {
          let dstIdx = Math.floor(Math.random() * 5);
          while (dstIdx === srcIdx)
            dstIdx = Math.floor(Math.random() * 5);

          const dotIdx = Math.floor(Math.random() * srcDots.length);
          const dot = srcDots[dotIdx];
          const [sx, sy] = dotScreenPos(ISLAND_CONFIGS[srcIdx], dot);
          const destDot: DotData = {
            gx: Math.floor(Math.random() * 4),
            gy: Math.floor(Math.random() * 4),
            color: dot.color,
          };
          const [ex, ey] = dotScreenPos(ISLAND_CONFIGS[dstIdx], destDot);

          migrationRef.current = {
            fromIsland: srcIdx,
            toIsland: dstIdx,
            dotIdx,
            progress: 0,
            color: dot.color,
            sx,
            sy,
            ex,
            ey,
          };
        }
      }

      // Animate migration
      if (migrationRef.current) {
        const m = migrationRef.current;
        m.progress += 1 / 24;
        const t = Math.min(m.progress, 1);
        const x = m.sx + (m.ex - m.sx) * t;
        const y = m.sy + (m.ey - m.sy) * t - Math.sin(t * Math.PI) * 50;

        // Glow trail
        ctx.save();
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = m.color;
        ctx.fillRect(Math.round(x), Math.round(y), PX * 2, PX * 2);
        ctx.restore();

        if (m.progress >= 1) {
          const srcDots = islands[m.fromIsland];
          if (m.dotIdx < srcDots.length) {
            const removed = srcDots.splice(m.dotIdx, 1)[0];
            islands[m.toIsland].push({
              gx: Math.floor(Math.random() * 4),
              gy: Math.floor(Math.random() * 4),
              color: removed.color,
            });
          }
          migrationRef.current = null;
        }
      }
    },
    []
  );

  usePixelCanvas(canvasRef, draw, 12);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <h2 className="font-heading text-pixel-blue text-[10px] sm:text-xs mb-4 text-center">
        {'> STEP 3: POPULATION & ISLANDS'}
      </h2>
      <p className="text-[#888] text-sm sm:text-base mb-6 text-center max-w-lg">
        Programs live on separate islands. The best programs occasionally
        migrate, spreading good ideas across populations.
      </p>
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        className="max-w-full h-auto"
      />
    </section>
  );
}
