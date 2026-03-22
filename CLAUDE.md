# AlphaEvolve Explainer — Pixel Art Interactive Web

## Project Overview
An interactive pixel-art styled educational website explaining:
1. How AlphaEvolve (LLM-guided evolutionary search) works
2. How it applies to Buck-Boost DC-DC converter control optimization

Built for GENG 8030 group project at University of Windsor.

## Tech Stack
- Next.js 15 (App Router, TypeScript)
- Tailwind CSS for layout/utility
- HTML5 Canvas or SVG for pixel-art animations
- Framer Motion for page transitions and UI animation

## Visual Style
- **Pixel art / retro 8-bit aesthetic** throughout
- 2D only, no 3D
- Color palette: dark background (#0f0f23), neon green (#00ff41), 
  electric blue (#00d4ff), warm orange (#ff6b35), white text
- Pixel font: "Press Start 2P" from Google Fonts
- All diagrams rendered as pixel-art style, not standard SVGs

## Architecture
- `/app/page.tsx` — Landing / AlphaEvolve explainer (canvas 1)
- `/app/buckboost/page.tsx` — Buck-Boost + AlphaEvolve demo (canvas 2)
- `/components/` — Reusable pixel-art UI components
- `/lib/` — Simulation logic, animation helpers

## Key Domain Knowledge
- AlphaEvolve = LLM + evolutionary search to discover programs
- Flow: Seed program → LLM proposes mutations (SEARCH/REPLACE diffs) 
  → Evaluate fitness → Select best → Repeat
- Buck-Boost converter: V_in=10V, V_ref=15V, L=2.2mH, C=8mF, R=10Ω
- Evolved controller has 7 innovations: di/dt V_in estimation, 
  nonlinear gain compensation, gain-scheduled PI, load R estimation,
  power-balance current feedforward, dv/dt integral decay, 
  asymmetric slew limiter

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — Lint check

## Code Conventions
- Functional components with hooks only
- Use `'use client'` directive for interactive components
- Keep Canvas rendering logic in custom hooks (`usePixelCanvas`, etc.)
- Comments in English, Chinese OK in commit messages
- No `any` types — use proper interfaces

## Don'ts
- Don't use 3D libraries (Three.js, etc.)
- Don't use heavy charting libs — draw pixel-art charts manually on Canvas
- Don't put simulation logic in components — keep in `/lib/`
- Don't use CSS modules — Tailwind only