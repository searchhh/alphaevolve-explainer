'use client';

import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

interface Scenario {
  name: string;
  weight: string;
  seed: number;
  evolved: number;
  gain: string;
  highlight: boolean;
}

const SCENARIOS: Scenario[] = [
  {
    name: 'Startup 20V',
    weight: '12%',
    seed: 80.59,
    evolved: 91.91,
    gain: '+14%',
    highlight: false,
  },
  {
    name: 'Load step 20V',
    weight: '13%',
    seed: 57.84,
    evolved: 64.45,
    gain: '+11%',
    highlight: false,
  },
  {
    name: 'Input sag 20V',
    weight: '10%',
    seed: 59.29,
    evolved: 91.65,
    gain: '+55%',
    highlight: true,
  },
  {
    name: 'Combined 20V',
    weight: '30%',
    seed: 22.8,
    evolved: 47.42,
    gain: '+108%',
    highlight: true,
  },
  {
    name: 'Startup 30V',
    weight: '5%',
    seed: 75.7,
    evolved: 82.81,
    gain: '+9%',
    highlight: false,
  },
  {
    name: 'Combined 30V',
    weight: '10%',
    seed: 5.4,
    evolved: 44.86,
    gain: '+731%',
    highlight: true,
  },
  {
    name: 'Combined 35V',
    weight: '10%',
    seed: 7.33,
    evolved: 38.23,
    gain: '+421%',
    highlight: true,
  },
  {
    name: 'Stability',
    weight: '10%',
    seed: 100.0,
    evolved: 100.0,
    gain: '—',
    highlight: false,
  },
];

export default function ScenarioBreakdown() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [visibleRows, setVisibleRows] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleRows(SCENARIOS.length + 1);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleRows(i);
      if (i > SCENARIOS.length) clearInterval(interval);
    }, 200);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <h2 className="font-heading text-pixel-blue text-[10px] sm:text-xs mb-4 text-center">
        {'> WHERE DID THE +44.9% COME FROM?'}
      </h2>
      <p className="text-[#888] text-xs sm:text-sm mb-6 text-center max-w-xl">
        EACH CONTROLLER IS TESTED ACROSS 7 SCENARIOS WITH WEIGHTED SCORING
      </p>

      {/* Terminal-style table */}
      <div className="w-full max-w-2xl border-4 border-pixel-blue bg-[#0a0a1a] overflow-x-auto">
        {/* Header */}
        <div className="border-b-2 border-pixel-blue px-3 py-2 flex items-center gap-2">
          <span className="text-pixel-orange text-[7px] sm:text-[8px]">
            {'<TABLE>'}
          </span>
          <span className="text-white text-[7px] sm:text-[8px]">
            per_scenario_scores.dat
          </span>
        </div>

        <div className="p-3 sm:p-4">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_40px_50px_50px_60px] sm:grid-cols-[1fr_50px_65px_65px_70px] gap-1 pb-2 border-b border-[#333] mb-2">
            <span className="text-[#666] text-[10px] sm:text-xs">
              SCENARIO
            </span>
            <span className="text-[#666] text-[10px] sm:text-xs text-right">
              WT
            </span>
            <span className="text-[#ff6b35] text-[10px] sm:text-xs text-right">
              SEED
            </span>
            <span className="text-[#00ff41] text-[10px] sm:text-xs text-right">
              EVOL
            </span>
            <span className="text-[#00d4ff] text-[10px] sm:text-xs text-right">
              GAIN
            </span>
          </div>

          {/* Data rows */}
          {SCENARIOS.map((s, idx) => (
            <div
              key={s.name}
              className="grid grid-cols-[1fr_40px_50px_50px_60px] sm:grid-cols-[1fr_50px_65px_65px_70px] gap-1 py-1 transition-opacity duration-300"
              style={{
                opacity: idx < visibleRows ? 1 : 0,
                borderBottom:
                  idx === SCENARIOS.length - 1 ? 'none' : '1px solid #1a1a2e',
              }}
            >
              <span
                className="text-[10px] sm:text-xs truncate"
                style={{ color: s.highlight ? '#ffffff' : '#999' }}
              >
                {s.name}
              </span>
              <span className="text-[#666] text-[10px] sm:text-xs text-right">
                {s.weight}
              </span>
              <span className="text-[#ff6b35] text-[10px] sm:text-xs text-right">
                {s.seed.toFixed(1)}
              </span>
              <span className="text-[#00ff41] text-[10px] sm:text-xs text-right">
                {s.evolved.toFixed(1)}
              </span>
              <span
                className="text-[10px] sm:text-xs text-right font-bold"
                style={{
                  color: s.highlight ? '#00d4ff' : '#666',
                }}
              >
                {s.gain}
              </span>
            </div>
          ))}

          {/* Total row */}
          <div
            className="grid grid-cols-[1fr_40px_50px_50px_60px] sm:grid-cols-[1fr_50px_65px_65px_70px] gap-1 pt-2 mt-2 border-t-2 border-pixel-green transition-opacity duration-500"
            style={{ opacity: visibleRows > SCENARIOS.length ? 1 : 0 }}
          >
            <span className="text-pixel-green text-xs sm:text-sm font-bold">
              COMPOSITE
            </span>
            <span className="text-[#666] text-xs sm:text-sm text-right">
              100%
            </span>
            <span className="text-[#ff6b35] text-xs sm:text-sm text-right font-bold">
              45.02
            </span>
            <span className="text-[#00ff41] text-xs sm:text-sm text-right font-bold">
              65.25
            </span>
            <span className="text-[#00d4ff] text-xs sm:text-sm text-right font-bold">
              +44.9%
            </span>
          </div>
        </div>
      </div>

      {/* Key insight */}
      <div className="w-full max-w-2xl mt-4 border-2 border-[#333] bg-[#0a0a1a] p-3">
        <p className="font-heading text-pixel-orange text-[8px] sm:text-[10px] mb-2">
          {'> KEY INSIGHT'}
        </p>
        <p className="text-[#999] text-xs sm:text-sm leading-5">
          The largest gains (+108% to +731%) occur at high step-up ratios (30V,
          35V) and combined disturbance scenarios — exactly where the seed
          controller&apos;s slow V_in estimator was the primary bottleneck. The
          AI-discovered di/dt estimator responds within one switching cycle,
          enabling disturbance-specific compensation.
        </p>
      </div>
    </section>
  );
}
