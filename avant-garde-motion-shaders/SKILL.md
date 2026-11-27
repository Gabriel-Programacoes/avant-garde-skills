---
name: avant-garde-motion-shaders
description: Design and engineer award-level WebGL2/GLSL shaders, procedural post-processing (Bayer dithering, liquid domain warping, raymarched SDFs, chromatic dispersion), spring physics, and scroll-driven choreography (GSAP, Lenis, View Transitions) in TypeScript. Use when the user asks for shaders, WebGL backgrounds, interactive canvas visuals, custom cursor physics, scroll-pinned animations, page transitions, or Lusion/Active Theory/Unicorn Studio-level motion craft.
---

# Avant-Garde Motion & Shaders

Goal: engineer 60fps procedural shaders and choreographed motion with the technical precision of Lusion, Active Theory, Darkroom Engineering, and Resn — aspect-correct GLSL, OKLCH color math in shaders, zero-leak WebGL2 lifecycles, velocity-reactive scroll, and tactile spring physics. Never ship generic floating purple blobs, uncapped Retina render loops, or broken GLSL.

## 1. Intake & Motion Brief

Extract from the user request. Ask only what is blocking; otherwise pick a bold default and state it.

| Input | If user gives it | If missing |
|-------|------------------|------------|
| Visual Role (Hero stage, interactive background, post-process lens, transition, UI micro-physics) | Use it | Hero stage + interactive pointer field |
| Shader / Motion Archetype (Dither/Halftone, Liquid Domain Warp, Raymarched SDF, Scroll/FLIP, Spring Field) | Follow strictly | Run divergence (section 3.2) |
| Input Driver (Pointer velocity, Scroll progress, Audio FFT, Autonomous time, Click impulse) | Use it | Pointer velocity + autonomous time |
| Color Tokens (OKLCH / hex palette) | Convert via `scripts/palette.mjs` & pass as `vec3` uniforms | Generate via `scripts/palette.mjs` |
| Performance Target (Mobile-safe 60fps, Desktop studio, Ultra-light 2D/SVG) | Use it | Cap DPR at 2.0 (1.5 on mobile), auto-pause offscreen |

User instructions override every default in this skill.

### 1.1 Multi-Screen Continuity & Component Registry (`design-lock.mjs`)
Always run `node scripts/design-lock.mjs status <project-dir>` before starting:
- **Screen 1 (`STATUS: GREENFIELD`):** Extract reusable shader/motion primitives into `components/ui/<Name>.tsx` and run `node scripts/design-lock.mjs scan <project-dir> --write`.
- **Screen 2..N (`STATUS: LOCKED`):** Inherit all locked OKLCH tokens/fonts from `.ui-design-lock.json`, query `node scripts/design-lock.mjs find <project-dir> <keyword>` before building any widget, reuse registered components, and run `node scripts/design-lock.mjs verify <project-dir>`.

---

## 2. Anti-Slop Shader & Motion Laws

Never ship these amateur motion or WebGL failure modes:
- **No stretched UVs:** Never use `gl_FragCoord.xy / u_resolution.xy` directly for shapes without aspect-ratio correction (`(gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y)`).
- **No WebGL1 / WebGL2 syntax soup:** Never mix `#version 300 es` with `varying`, `attribute`, `gl_FragColor`, or `texture2D`. Standardize on clean **WebGL2 (`#version 300 es`)** with `in`, `out vec4 fragColor`, and `texture()`.
- **No uncapped Retina GPU drain:** Always clamp device pixel ratio: `const dpr = Math.min(window.devicePixelRatio || 1, 2);`.
- **No zombie render loops:** Every `requestAnimationFrame` loop must pause when off-screen (`IntersectionObserver`), when the tab/window is hidden (`document.hidden`), and clean up (`cancelAnimationFrame` + `gl.getExtension('WEBGL_lose_context')`) on unmount.
- **No raw mouse coordinates in shaders:** Raw `mousemove` jumps between frames. Always damp pointer coordinates with frame-rate independent exponential decay (`lerp(current, target, 1.0 - exp(-decay * dt))`).
- **No ignored `prefers-reduced-motion`:** Pass `u_reduced` (`0.0` or `1.0`) into shaders so reduced-motion users see a calm, high-craft static composition instead of faststrobing or dizzying distortion.
- **No generic AI plasma blobs:** Avoid aimless 3-color sine-wave gradients. Every shader needs a tactile surface rule (ordered Bayer dithering, halftone cells, crisp SDF contours, refractive caustics, or analog scanline grain).

---

## 3. Five Shader & Choreography Archetypes

### 3.1 Archetypes
1. **Ordered Bayer Dithering & Editorial Halftone:**
   - Quantizes continuous lighting or SDF gradients through an 8x8 or 4x4 Bayer threshold matrix or rotated CMYK halftone grid.
   - Aesthetic: 1-bit/2-bit architectural blueprint, screenprinted zine, Teenage Engineering monochrome OLED.
2. **Liquid Domain Warping & Chromatic Dispersion:**
   - Nested Fractal Brownian Motion (`fbm(p + fbm(p + u_time))`) driven by damped pointer velocity and ring ripples, with subtle RGB wavelength offset along surface normals.
   - Aesthetic: Dark mercury, refractive obsidian glass, ink-in-water laboratory.
3. **Raymarched SDF Monoliths (Zero-Polygon 3D):**
   - Analytic Signed Distance Fields (torus, box, octahedron, gyroid) blended with smooth minimum (`smin`), lit with analytic normals, Fresnel rim glow, and ambient occlusion.
   - Aesthetic: Brutalist kinetic sculpture, liquid metal artifacts, precision CAD solid modeling.
4. **Kinetic Scroll & Clip-Path Choreography:**
   - Scroll velocity drives typographic skew/stretch (`font-variation-settings` + `transform: skewY()`), while sections pin and reveal through geometric `clip-path: polygon(...)` wipes.
5. **Tactile Spring & Magnetic Vector Fields:**
   - A 2D grid of hairlines, glyphs, or particles that deflect elastically around the cursor with Hooke's law + velocity damping and snap back with harmonic overshoot.

### 3.2 Constraint Draw & Anti-Repetition
1. Read `history.md` in this skill folder. Do not reuse the same shader archetype, dominant hue (±20°), or primary input driver from the last 5 entries.
2. Draw 2 constraints before coding:
   ```bash
   node scripts/shader-constraints.mjs 2 --domain <editorial|brutalist|luxury|cyber|audio>
   ```
3. After building and verifying, append one line to `history.md`:
   `YYYY-MM-DD | project | archetype | input driver | dominant oklch | post-fx | fps/audit status`

---

## 4. Production WebGL2 Runner (`examples/shader-stage.tsx`)

Use [`examples/shader-stage.tsx`](examples/shader-stage.tsx) as the zero-dependency WebGL2 full-screen triangle runner. It handles:
- `#version 300 es` vertex shader (`a_pos` fullscreen triangle -> `v_uv`), program linking, and full cleanup (`cancelAnimationFrame`, `ResizeObserver`, `IntersectionObserver`, `gl.delete*`).
- `dpr` capped at `2` (`Math.min(window.devicePixelRatio || 1, 2)`).
- Exponentially damped `u_pointer` + smoothed `u_velocity`.
- Auto-pause when off-screen (`IntersectionObserver`) or hidden (`document.hidden`), plus static frame lock when `prefers-reduced-motion: reduce` (`u_reduced = 1.0`).

Standard uniform contract: `u_resolution` (`vec2`), `u_time` (`float`), `u_pointer` (`vec2`), `u_velocity` (`float`), `u_reduced` (`float`).

---

## 5. Modular GLSL Toolkit (`examples/glsl-toolkit.glsl`)

Compose fragment shaders (`#version 300 es`) from the verified helpers in [`examples/glsl-toolkit.glsl`](examples/glsl-toolkit.glsl):
- `aspectUv(uv, res)` — aspect-corrected centered coordinates (`-0.5..0.5` on shortest axis).
- `oklch2rgb(L, C, H_deg)` — OKLCH-to-sRGB conversion inside GLSL so canvas colors match CSS tokens.
- `hash21(p)`, `noise(p)`, `fbm(p)` — 4-octave FBM for liquid domain warping.
- `smin(a, b, k)` — smooth minimum for raymarched / 2D SDF blending.
- `bayer4x4(fragCoord)` — 4x4 ordered Bayer threshold matrix for tactile quantization.

---

## 6. Tactile Spring & Scroll Choreography (`examples/spring-2d.ts`)

Use [`examples/spring-2d.ts`](examples/spring-2d.ts) for magnetic buttons, damped cursor physics (`Spring2D`, `safeDt` clamped at `0.033s`), and velocity-reactive typography skew (`applyScrollSkew`, clamped to `[-6deg, 6deg]`).

---

## 7. Workflow & Computational Shader Audit

1. **Intake & History Check**: Read `history.md` and run `node scripts/shader-constraints.mjs 2 --domain <domain>`.
2. **Palette & OKLCH Uniforms**: Generate colors with `node scripts/palette.mjs` and pass exact L, C, H values into `oklch2rgb()` inside GLSL so WebGL canvas colors match DOM CSS tokens seamlessly.
3. **Build Shader + Choreography**: Implement WebGL2 fragment shader + DOM overlay with DPR clamp, pointer damping, and `prefers-reduced-motion` uniform.
4. **Computational Shader Audit**:
   Run `scripts/audit-shaders.mjs` against the source folder and live URL:
   ```bash
   node scripts/audit-shaders.mjs ./src
   node scripts/audit-shaders.mjs http://localhost:3000
   ```
   Verifies WebGL2 syntax consistency, DPR cap, RAF cleanup, reduced-motion handling, aspect-ratio correction, and zero live WebGL compilation errors (`gl.getError() === 0`).
5. **Visual Loop & Multi-Frame Verification**: Capture screenshots at `1440x900` and `390x844` and verify contrast of overlaid typography against the live shader canvas.
6. **Record History**: Log the build in `history.md`.
