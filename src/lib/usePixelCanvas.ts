'use client';

import { useEffect, useRef } from 'react';

export function usePixelCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  draw: (ctx: CanvasRenderingContext2D, frame: number, width: number, height: number) => void,
  fps: number = 12
) {
  const frameRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    frameRef.current = 0;
    lastTimeRef.current = 0;

    const interval = 1000 / fps;
    let animId: number;

    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = time;
      }
      const delta = time - lastTimeRef.current;
      if (delta < interval) return;
      lastTimeRef.current = time - (delta % interval);
      draw(ctx, frameRef.current, canvas.width, canvas.height);
      frameRef.current++;
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [canvasRef, draw, fps]);
}
