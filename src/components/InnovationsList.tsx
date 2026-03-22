'use client';

import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

interface Innovation {
  id: number;
  name: string;
  detail: string;
  color: string;
}

const INNOVATIONS: Innovation[] = [
  {
    id: 1,
    name: 'di/dt INPUT VOLTAGE ESTIMATOR',
    detail:
      'Uses inductor current derivative to estimate V_in in real-time, responding within one switching cycle to input voltage sags',
    color: '#00ff41',
  },
  {
    id: 2,
    name: 'ONLINE LOAD RESISTANCE ESTIMATOR',
    detail:
      'Estimates R_load = v_out / (i_L * (1-d)) from live measurements, feeding the current feedforward term',
    color: '#00d4ff',
  },
  {
    id: 3,
    name: 'NONLINEAR GAIN COMPENSATION',
    detail:
      'G_comp = ((1-d)^2 + k) / (0.25 + k) compensates the buck-boost nonlinear voltage-conversion gain at high duty cycles',
    color: '#ff6b35',
  },
  {
    id: 4,
    name: 'GAIN-SCHEDULED PI CONTROL',
    detail:
      'Three error bands (|e|>3V, 1-3V, <1V) with different Kp/Ki gains, scaled by G_comp for operating-point adaptation',
    color: '#00ff41',
  },
  {
    id: 5,
    name: 'POWER-BALANCE CURRENT FEEDFORWARD',
    detail:
      'Computes steady-state current reference i_ref = v_ref^2 / (R_load * V_in) and adds feedforward to duty cycle output',
    color: '#00d4ff',
  },
  {
    id: 6,
    name: 'dv/dt INTEGRAL DECAY',
    detail:
      'When |dv_out/dt| > 50 V/s, integrator softly decays (x0.95) instead of hard-clamping, reducing transient overshoot',
    color: '#ff6b35',
  },
  {
    id: 7,
    name: 'ASYMMETRIC SLEW RATE LIMITER',
    detail:
      'Duty cycle rate limit adapts to operating point: d_max = 0.08(1-d)/0.5, downward slew is 2x faster to reject overvoltage',
    color: '#00ff41',
  },
];

export default function InnovationsList() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount(INNOVATIONS.length);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= INNOVATIONS.length) clearInterval(interval);
    }, 300);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <h2 className="font-heading text-pixel-blue text-[10px] sm:text-xs mb-4 text-center">
        {'> 7 AI-DISCOVERED INNOVATIONS'}
      </h2>
      <p className="text-[#888] text-xs sm:text-sm mb-6 text-center max-w-xl">
        NOT DESIGNED BY HUMANS — DISCOVERED THROUGH ~3,767 EVOLUTIONARY
        ITERATIONS USING GEMINI 2.5 FLASH
      </p>

      <div className="w-full max-w-2xl space-y-2">
        {INNOVATIONS.map((item, idx) => (
          <div
            key={item.id}
            className="border-2 bg-[#0a0a1a] p-3 transition-all duration-500"
            style={{
              borderColor: idx < visibleCount ? item.color : '#1a1a2e',
              opacity: idx < visibleCount ? 1 : 0,
              transform:
                idx < visibleCount ? 'translateX(0)' : 'translateX(-20px)',
            }}
          >
            <div className="flex items-start gap-2">
              <span
                className="text-sm sm:text-base shrink-0 font-bold"
                style={{ color: item.color }}
              >
                [{item.id}]
              </span>
              <div>
                <p
                  className="text-xs sm:text-sm mb-1 font-semibold"
                  style={{ color: item.color }}
                >
                  {item.name}
                </p>
                <p className="text-[#999] text-[10px] sm:text-xs leading-4">
                  {item.detail}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
