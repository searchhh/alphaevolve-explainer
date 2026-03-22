'use client';

import { useState, useEffect } from 'react';

const TITLE = 'AlphaEvolve: AI that writes code to discover better code';

export default function PixelTerminal() {
  const [displayed, setDisplayed] = useState('');
  const [cursorOn, setCursorOn] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(TITLE);
      setDone(true);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(TITLE.slice(0, i));
      if (i >= TITLE.length) {
        setDone(true);
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-3xl">
        {/* Terminal window */}
        <div className="border-4 border-pixel-green bg-[#0a0a1a] shadow-[0_0_30px_rgba(0,255,65,0.15)]">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b-2 border-pixel-green px-3 py-2">
            <div className="w-3 h-3 bg-pixel-orange" />
            <div className="w-3 h-3 bg-pixel-blue" />
            <div className="w-3 h-3 bg-pixel-green" />
            <span className="font-heading text-pixel-green text-[7px] sm:text-[8px] ml-2">
              alphaevolve.exe
            </span>
          </div>
          {/* Terminal body */}
          <div className="p-4 sm:p-6 min-h-[120px]">
            <div className="flex flex-wrap">
              <span className="text-pixel-green text-sm sm:text-lg mr-2">
                $
              </span>
              <span className="text-pixel-green text-sm sm:text-lg leading-relaxed break-all">
                {displayed}
              </span>
              <span
                className={`text-pixel-green text-sm sm:text-lg transition-opacity duration-100 ${
                  cursorOn ? 'opacity-100' : 'opacity-0'
                }`}
              >
                █
              </span>
            </div>
          </div>
        </div>

        {done && (
          <p className="text-pixel-blue text-[7px] sm:text-[8px] mt-6 text-center animate-pulse">
            {'▼ SCROLL DOWN TO LEARN HOW IT WORKS ▼'}
          </p>
        )}
      </div>
    </section>
  );
}
