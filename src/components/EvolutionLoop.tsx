'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

interface Step {
  label: string;
  detail: string;
  color: string;
}

const STEPS: Step[] = [
  {
    label: 'CODE BASE',
    detail: 'Current best program (starts as the seed)',
    color: '#00ff41',
  },
  {
    label: 'LLM READS\n& MUTATES',
    detail: 'AI reads the code and proposes a SEARCH/REPLACE diff',
    color: '#00d4ff',
  },
  {
    label: 'EVALUATOR\nSCORES',
    detail: 'Run the mutated code and measure its fitness',
    color: '#ff6b35',
  },
  {
    label: 'SELECTION',
    detail: 'Better score? Keep it. Worse? Discard it.',
    color: '#00ff41',
  },
];

export default function EvolutionLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: '-50px' });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1200);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <h2 className="text-pixel-blue text-[10px] sm:text-xs mb-8 text-center">
        {'> STEP 2: THE EVOLUTION LOOP'}
      </h2>

      <div className="w-full max-w-2xl">
        {/* Loop diagram — 2x2 grid with arrows */}
        <div className="grid grid-cols-[1fr_40px_1fr] sm:grid-cols-[1fr_60px_1fr] grid-rows-[auto_32px_auto] gap-0 items-center justify-items-center">
          {/* Row 1 */}
          <StepBox step={STEPS[0]} active={activeStep === 0} />
          <ArrowChar direction="right" active={activeStep === 0} />
          <StepBox step={STEPS[1]} active={activeStep === 1} />

          {/* Row 2 — vertical arrows */}
          <ArrowChar direction="up" active={activeStep === 3} />
          <div />
          <ArrowChar direction="down" active={activeStep === 1} />

          {/* Row 3 */}
          <StepBox step={STEPS[3]} active={activeStep === 3} />
          <ArrowChar direction="left" active={activeStep === 2} />
          <StepBox step={STEPS[2]} active={activeStep === 2} />
        </div>

        {/* Active step description */}
        <div className="mt-6 sm:mt-8 min-h-[40px] flex items-center justify-center">
          <p
            className="text-[8px] sm:text-[10px] text-center transition-colors duration-300"
            style={{ color: STEPS[activeStep].color }}
          >
            {STEPS[activeStep].detail}
          </p>
        </div>

        <p className="text-pixel-orange text-[7px] sm:text-[8px] mt-4 text-center">
          REPEAT x1000s OF GENERATIONS
        </p>
      </div>
    </section>
  );
}

function StepBox({
  step,
  active,
}: {
  step: Step;
  active: boolean;
}) {
  return (
    <div
      className="border-4 p-3 sm:p-4 w-full text-center transition-all duration-300"
      style={{
        borderColor: active ? step.color : '#333',
        backgroundColor: active ? `${step.color}18` : '#0a0a1a',
        boxShadow: active ? `0 0 24px ${step.color}30` : 'none',
      }}
    >
      <span
        className="text-[7px] sm:text-[9px] whitespace-pre-line leading-4"
        style={{ color: active ? step.color : '#666' }}
      >
        {step.label}
      </span>
    </div>
  );
}

function ArrowChar({
  direction,
  active,
}: {
  direction: 'up' | 'down' | 'left' | 'right';
  active: boolean;
}) {
  const chars: Record<string, string> = {
    right: '>>>',
    left: '<<<',
    down: '\u25BC',
    up: '\u25B2',
  };

  return (
    <span
      className="text-[10px] sm:text-sm transition-colors duration-300"
      style={{ color: active ? '#00ff41' : '#333' }}
    >
      {chars[direction]}
    </span>
  );
}
