'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useInView } from 'framer-motion';
import { usePixelCanvas } from '@/lib/usePixelCanvas';

const PX = 4;
const CANVAS_W = 620;
const CANVAS_H = 420;

export default function ResultComparison() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px' });
  const inViewRef = useRef(false);
  const startFrameRef = useRef(-1);

  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, frame: number, w: number, h: number) => {
      ctx.clearRect(0, 0, w, h);

      if (!inViewRef.current) return;

      if (startFrameRef.current === -1) {
        startFrameRef.current = frame;
      }

      const elapsed = frame - startFrameRef.current;
      const progress = Math.min(1, elapsed / 48);

      const barWidth = 100;
      const maxBarHeight = 260;
      const barBottom = 330;

      const score1 = 58;
      const score2 = 84;

      // Bar 1: Simple PID
      const h1 =
        Math.round(((score1 / 100) * maxBarHeight * progress) / PX) * PX;
      ctx.fillStyle = '#ff6b35';
      ctx.fillRect(140, barBottom - h1, barWidth, h1);
      ctx.strokeStyle = '#cc5528';
      ctx.lineWidth = 2;
      ctx.strokeRect(140, barBottom - h1, barWidth, h1);

      // Bar 2: Evolved Controller
      const h2 =
        Math.round(((score2 / 100) * maxBarHeight * progress) / PX) * PX;
      ctx.fillStyle = '#00ff41';
      ctx.fillRect(380, barBottom - h2, barWidth, h2);
      ctx.strokeStyle = '#00cc34';
      ctx.lineWidth = 2;
      ctx.strokeRect(380, barBottom - h2, barWidth, h2);

      // Baseline
      ctx.fillStyle = '#444';
      ctx.fillRect(100, barBottom, 440, 2);

      // Labels
      ctx.font = '9px "Press Start 2P", monospace';
      ctx.textAlign = 'center';

      ctx.fillStyle = '#ff6b35';
      ctx.fillText('SIMPLE', 190, barBottom + 24);
      ctx.fillText('PID', 190, barBottom + 42);

      ctx.fillStyle = '#00ff41';
      ctx.fillText('EVOLVED', 430, barBottom + 24);
      ctx.fillText('CTRL', 430, barBottom + 42);

      // Scores above bars
      if (progress > 0.05) {
        const d1 = Math.round(score1 * progress);
        const d2 = Math.round(score2 * progress);

        ctx.font = '16px "Press Start 2P", monospace';

        ctx.fillStyle = '#ff6b35';
        ctx.fillText(String(d1), 190, barBottom - h1 - 16);

        ctx.fillStyle = '#00ff41';
        ctx.fillText(String(d2), 430, barBottom - h2 - 16);
      }

      // Title
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillStyle = '#888';
      ctx.fillText('FITNESS SCORE', Math.round(w / 2), 30);
    },
    []
  );

  usePixelCanvas(canvasRef, draw, 12);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <h2 className="text-pixel-blue text-[10px] sm:text-xs mb-8 text-center">
        {'> THE RESULT'}
      </h2>
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        className="max-w-full h-auto"
      />
      <p className="text-pixel-green text-[7px] sm:text-[8px] mt-6 text-center">
        SCORE: 58 → 84 (+45% IMPROVEMENT)
      </p>
    </section>
  );
}
