# Pixel Art Rendering Rules

When drawing on HTML5 Canvas:
- Always set `ctx.imageSmoothingEnabled = false` for crisp pixels
- Use integer coordinates only — no sub-pixel rendering
- Standard pixel scale: 4x (each "pixel" = 4x4 screen pixels)
- Draw backgrounds as full-canvas fills, not CSS backgrounds
- For text on Canvas, use bitmap font rendering or overlay DOM text 
  with "Press Start 2P" font
- Animation frame rate: 12-15fps for retro feel, not 60fps
