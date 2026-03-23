'use client';

import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

interface CodeLine {
  num: number;
  code: string;
  color: string;
}

const CODE_LINES: CodeLine[] = [
  { num: 1, code: 'def pid_controller(error, dt):', color: '#00d4ff' },
  { num: 2, code: '    Kp = 1.0', color: '#ffffff' },
  { num: 3, code: '    Ki = 0.1', color: '#ffffff' },
  { num: 4, code: '    Kd = 0.05', color: '#ffffff' },
  { num: 5, code: '', color: '#ffffff' },
  { num: 6, code: '    P = Kp * error', color: '#00ff41' },
  { num: 7, code: '    I += Ki * error * dt', color: '#00ff41' },
  { num: 8, code: '    D = Kd * (error - prev) / dt', color: '#00ff41' },
  { num: 9, code: '', color: '#ffffff' },
  { num: 10, code: '    return P + I + D', color: '#ff6b35' },
];

export default function SeedProgram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount(CODE_LINES.length);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= CODE_LINES.length) clearInterval(interval);
    }, 180);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-2xl">
        <h2 className="font-heading text-pixel-blue text-[10px] sm:text-xs mb-6 text-center">
          {'> STEP 1: THE SEED PROGRAM'}
        </h2>

        {/* Code editor */}
        <div className="border-4 border-pixel-blue bg-[#0a0a1a]">
          {/* Editor title bar */}
          <div className="flex items-center gap-2 border-b-2 border-pixel-blue px-3 py-2">
            <span className="font-heading text-pixel-orange text-[7px] sm:text-[8px]">
              {'<SEED>'}
            </span>
            <span className="text-white text-[7px] sm:text-[8px]">
              pid_controller.py
            </span>
          </div>
          {/* Code area */}
          <div className="p-3 sm:p-4">
            {CODE_LINES.map((line, idx) => (
              <div
                key={line.num}
                className="flex transition-opacity duration-300"
                style={{ opacity: idx < visibleCount ? 1 : 0 }}
              >
                <span className="text-[#444] text-sm sm:text-base w-6 sm:w-8 text-right mr-3 sm:mr-4 select-none leading-6">
                  {line.num}
                </span>
                <span
                  className="text-sm sm:text-base whitespace-pre leading-6"
                  style={{ color: line.color }}
                >
                  {line.code || '\u00A0'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-pixel-orange text-sm sm:text-base mt-4 text-center">
          THIS IS WHERE EVOLUTION BEGINS
        </p>
      </div>
    </section>
  );
}
