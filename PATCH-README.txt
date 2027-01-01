LAUNCH KING — PATCH FILES ONLY

Replace the matching files in the existing LAUNCH-KING project root:
- index.html
- game.js
- ui.js
- style.css

Do not replace or delete other project files. Keep all existing image, model,
shader, PWA and library assets in place.

Changes:
- From/To terminal selection based on the existing river-route graph.
- Mobile rendering cost reductions: lower geometry tiers, pixel-ratio caps,
  smaller shadow maps and lower-resolution/throttled water reflections.
- Wider/brighter directional searchlight with drag-to-aim control.
- Professional text-based gameplay controls and compact fuel/hull status.
- Steering/gear touch-area and transition styling refinements.

Validation:
- Node syntax checks passed for game.js, ui.js, app.js and boot.js.
- Route graph connectivity checked across all 13 mapped ports.
- Browser/device FPS, Android GPU, physical touch and visual QA have not
  been performed in this environment.
