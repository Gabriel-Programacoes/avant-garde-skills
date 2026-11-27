# Avant-Garde Skills Suite

<p align="center">
  <img src="assets/avant-garde-banner.png" alt="Avant-Garde Skills Suite" width="100%" />
</p>

[![Version: 1.1.0](https://img.shields.io/badge/Version-1.1.0-blue)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Skills: 7](https://img.shields.io/badge/Skills-7%20Active-emerald)](package.json)
[![Auditors: Zero--Dep](https://img.shields.io/badge/Auditors-Zero--Dependency-orange)](package.json)
[![Tests: Passing](https://img.shields.io/badge/Tests-19%20Checks%20Passing-brightgreen)](package.json)

> **The Studio-Grade UI/UX Intelligence Suite for AI Coding Agents.**  
> Compatible with **Google Gemini CLI / Antigravity (AGY)**, **Claude Code**, **OpenAI Agents**, and **Codex**.

Replaces generic "AI slop" — purple/indigo gradients, floating pastel pill badges, template monoculture (the copy-pasted hero + 3 cards + 1 chart formula), and empty chatbot boxes — with **authentic domain archetypes, APCA contrast, aspect-correct WebGL2 shaders, zero-asset Web Audio synthesis, and multi-screen design lock**.

---

## ⚡ Quick Start (Instant Installation via `npx`)

Install all 7 skills into detected agent directories (`~/.gemini/skills`, `~/.claude/skills`, `~/.agents/skills`, `~/.codex/skills`) with a single command — never creates unused agent folders, and preserves your existing `history.md` logs on updates:

```bash
# Direct run via npm package (detected agents only)
npx avant-garde-skills

# Or force initialization across all 4 supported agent directories
npx avant-garde-skills install --all-agents

# Or run directly from GitHub without installing anything
npx github:Gabriel-Programacoes/avant-garde-skills
```

### Install Specific Skills or Target a Specific Agent
```bash
# Install only frontend and AI-UX to Claude Code
npx avant-garde-skills install avant-garde-frontend avant-garde-ai-ux --agent claude

# Install all skills into a custom folder or project repo
npx avant-garde-skills install --dest ./my-project/.agent/skills

# List all available skills and descriptions
npx avant-garde-skills list
```

---

## 🎮 Prompting Guide: Default vs. `--wild` & Skill Targeting

How you prompt the agent determines the creative archetype and domain precision:

### 1. Editorial Bold (Default) vs. `--wild` Mode

| Mode | Intended Domain | Creative Character | Prompt Trigger |
|---|---|---|---|
| **Editorial Bold (Default)** | Commercial SaaS, FinTech, E-Commerce, Clinics, Studios, Portfolios | Domain-diverse, high-contrast, usability-safe studio craft (Editorial Swiss, Sunlit Daylight, Obsidian Precision, or Refractive Atelier). Executes vague/action prompts directly via Concept B with 1 mandatory Signature Moment and an interactive above-the-fold utility. | *"Refactor the current interface to a modern, beautiful frontend."* |
| **`--wild` Mode** | Art direction, luxury fashion, music drops, manifestos, Awwwards experiments | Convention-breaking: horizontal sideways scroll, single fixed physical canvas (ticket, dossier, camera), vertical/rotated type, monochrome revealed by interaction. | Add `--wild` to your prompt: *"Create an experimental fashion portfolio (--wild mode)."* |

> **Incremental vs. Visual Redesign Mode:** Asking to *"add Screen 2"* or *"add a modal"* enters **Incremental Mode** (strictly locks tokens and reuses components from `.ui-design-lock.json`). Asking to *"refactor the current UI"* or *"redesign this interface"* enters **Visual Redesign Mode** — preserving business logic and routes while intentionally replacing layout, palette, typography, and re-locking the new DNA.

### 2. Targeting Specific Skills Exclusively

To force the agent to activate a specific domain engine, mention the skill name directly in your prompt:

- **Mobile Pocket Instruments (`avant-garde-mobile-tactile`):**  
  > *"Using `avant-garde-mobile-tactile`, design a tactile camera exposure calculator with a 100dvh safe-area shell, rotary dials, and thumb-zone ergonomics."*

- **Desktop & Tauri Software (`avant-garde-desktop`):**  
  > *"Using `avant-garde-desktop`, build an audio mastering console with pointer-locked scrubbers, sub-120ms keyboard shortcuts, and custom window chrome."*

- **Procedural Shaders & 60fps Motion (`avant-garde-motion-shaders`):**  
  > *"Using `avant-garde-motion-shaders`, create an aspect-correct WebGL2 background with liquid domain warping and Bayer dithering."*

- **Editorial Data Journalism (`avant-garde-data-viz`):**  
  > *"Using `avant-garde-data-viz`, build an ocean temperature horizon plot with perceptual OKLCH scales and Tufte-style margin annotations."*

- **Generative AI Workbenches (`avant-garde-ai-ux`):**  
  > *"Using `avant-garde-ai-ux`, create a post-chat legal redline workbench with inline `<del>`/`<ins>` diffs, epistemic confidence markers, and citation cards."*

- **Procedural Acoustics & Micro-Haptics (`avant-garde-sonic-haptics`):**  
  > *"Using `avant-garde-sonic-haptics`, synthesize zero-asset (<2KB) Web Audio mechanical relay clicks and rotary detent feedback."*

- **Multi-Screen Design Lock (`design-lock`):**  
  > *"Create Screen 2 for my patient portal, reusing the LuminaCalendar and exact tokens from Screen 1 with zero design drift."*

---

## 🥊 The Proof: Before vs. After (Same Exact Prompt)

**Prompt given to the AI:**  
> *"Create a modern, high-tier private wealth and real-world asset (RWA) allocation workbench with yield analytics, portfolio waterfall breakdown, and secondary market liquidity depth."*

### ❌ Without Avant-Garde (Typical AI Slop Baseline)
*Inter font everywhere, generic purple/indigo blur blobs, centered marketing hero with glowing gradient text, 3 identical metric cards, pastel pill badges with 9999px radius, static dead SVG, no physical presence.*

<p align="center">
  <img src="evals/comparison-showcase/shot-without-skill.png" alt="Without Avant-Garde (AI Slop)" width="100%" />
</p>

### ✅ With Avant-Garde Skills (Institutional Command Workbench)
*Architectural Obsidian & Titanium terminal. Zero marketing fluff hero. Real-time global market ribbon with active UTC financial clocks (Zürich / NYC), asymmetric 3-panel workbench (310px waterfall ledger | 1fr continuous orderbook & macro stress matrix | 370px capital liquidation desk), `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono` (`tabular-nums`), zero pastel pill badges, stepped physical sliders, and zero-asset procedural Web Audio API acoustic feedback.*

<p align="center">
  <img src="evals/comparison-showcase/shot-with-skill.png" alt="With Avant-Garde (Institutional Craft)" width="100%" />
</p>

| Dimension | Without Avant-Garde (Default LLM) | With Avant-Garde Suite |
|---|---|---|
| **Structural Archetype** | Generic SaaS landing page template disguised as an app | Institutional Multi-Panel Trading & Capital Allocation Terminal |
| **Page Anatomy** | Centered Hero + 3 equal cards + dummy table | Top status ribbon + 3-column asymmetric cockpit (Ledger \| Orderbook \| Desk) |
| **Color System** | Generic RGB/Tailwind `#0f172a` + purple-indigo gradient | Perceptually uniform OKLCH obsidian ground + titanium gold & emerald accents |
| **Typography** | Default `Inter` across all headings, numbers, and labels | Expressive `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono` |
| **Status / Tags** | Pastel pill/badge bubbles (`border-radius: 9999px`) | Architectural naked monospace ledgers, bracketed attestation tags `[AUDITED]` |
| **Numeric Telemetry** | Plain text that jitters during updates | Fixed `tabular-nums` with smooth 60fps `requestAnimationFrame` tweening |
| **Orderbook & Analytics** | Static line placeholder | Real-time SVG cumulative bid/ask depth curve + live macro stress matrix |
| **Sensory Feedback** | Zero sound, zero tactile presence | Zero-asset Web Audio API acoustic transients (`<1KB`) + physical detents |
| **Multi-Screen** | Amnesia & Design Drift (Screen 2 breaks Screen 1) | Automatic `.ui-design-lock.json` contract + component registry |

---

## 🏛️ The 7 Avant-Garde Skills

| Skill | Role & Domain | Signature Mechanics | Benchmark Eval |
|---|---|---|---|
| [**`avant-garde-frontend`**](avant-garde-frontend/SKILL.md) | Editorial Web, SaaS & E-Commerce | Layman-to-Studio Translator, APCA (`Lc`) contrast, Structural Archetype Diversity, Asymmetric Bento grids. | [Lumina Atelier](evals/layman-clinic-lumina) |
| [**`avant-garde-desktop`**](avant-garde-desktop/SKILL.md) | Hardware Instruments & Desktop Software (Tauri/Electron) | Pointer-locked scrubbers, sub-120ms keyboard keymaps, custom window chrome, BroadcastChannel multi-window. | [HexRack Studio](evals/desktop-hexrack) |
| [**`avant-garde-motion-shaders`**](avant-garde-motion-shaders/SKILL.md) | 60fps WebGL2 & Procedural Shaders | Aspect-correct GLSL `#version 300 es`, Bayer dithering, liquid domain warp, spring physics, Lenis/GSAP. | [Aether Stage](evals/motion-shaders-aether) |
| [**`avant-garde-data-viz`**](avant-garde-data-viz/SKILL.md) | Editorial Journalism & High-Frequency Telemetry | Tufte & Lupi craft, perceptual OKLCH color scales, ridgeline distributions, small multiples, 60fps Canvas/SVG. | [Pelagic Observatory](evals/data-viz-observatory) |
| [**`avant-garde-mobile-tactile`**](avant-garde-mobile-tactile/SKILL.md) | Pocket Instruments & Mobile PWAs | Thumb-zone ergonomics, 100dvh safe-area shells, rotary dials, spring-snapping bottom sheets, haptic feedback. | [Lux Rangefinder](evals/mobile-tactile-field) |
| [**`avant-garde-ai-ux`**](avant-garde-ai-ux/SKILL.md) | Post-Chat Generative Workbenches | Inline semantic diffs (`<del>`/`<ins>`), bidirectional citation matrices, transparent tool-call trace (`tabular-nums`). | [Veritas Clause](evals/ai-ux-veritas) |
| [**`avant-garde-sonic-haptics`**](avant-garde-sonic-haptics/SKILL.md) | Procedural Acoustics & Micro-Haptics | 100% zero-asset Web Audio API synthesis (`<2KB`), physical solenoid/ceramic transients, ADSR oscilloscope. | [Tonwerk T-1000](evals/sonic-haptics-atelier) |

---

## 🎯 Four Architectural Breakthroughs

### 1. Structural Archetype Diversity (Anti-Template Monoculture)
Bans the repetitive template formula: `Hero with Big Title -> 3 Equal KPI Cards -> 1 Line Chart -> 1 Simulator below`.  
Forces the agent to autonomously select an authentic structural archetype:
- **Institutional Command Desk (Bloomberg / Aladdin)**: Zero marketing fluff hero. Real-time status ribbon, asymmetric multi-column workbench, orderbook depth, direct execution desk.
- **Asymmetric Split Dossier (Perplexity Pro / Substack)**: 40/60 persistent inspection canvas on left, continuous reactive reading/evidence feed on right.
- **Tactile Modular Deck (Teenage Engineering / Braun)**: Vertically stacked hardware rack, analog rotaries, stepped sliders, 100dvh safe-area pocket layout.
- **Spatial Canvas & Contextual Inspector (Figma / Linear)**: Infinite/bounded canvas, floating minimal dock, contextual property inspectors.
- **Editorial Longform Investigation (NYT / The Pudding)**: Extreme typography scale, multi-column reading rhythm, inline Tufte margin plots.

### 2. The Layman-to-Studio Intent Translator
Non-technical users typically do not speak frontend jargon like *"refractive optical acrylic"* or *"APCA Lc 98.8 contrast"*. When a user asks:
> *"Refactor the current interface to a clean, modern frontend"*

The skill **never** punishes the user with generic purple AI templates, passive legacy-CSS tweaks, or one repetitive beige clone. It autonomously routes by domain + `history.md` and declares 1 Signature Moment:
- **"Clean, beautiful, modern / Designs of the moment"** → Selects between **Editorial Swiss High-Contrast**, **Sunlit Architectural Daylight**, **Obsidian Precision Studio**, or **Refractive Tactile Atelier** with asymmetric layout, expressive typography pairing, and a live above-the-fold interactive simulator.
- **"Outside the box / Bold / Memorable"** → Executes **Concept B (Unexpected, Usable)** with domain-filtered constraints (`constraints.mjs 2 --domain <domain>`), dramatic type contrast, and an interactive signature artifact.
- **"Elegant and sophisticated"** → Editorial Atelier / Quiet Luxury, hairline 1px borders, deep espresso or creamy limestone, generous negative space.
- **"Fast / practical productivity software"** → Linear/Cron/Stripe-style productivity monolith, `tabular-nums` readouts, instant keyboard navigation.

### 3. Multi-Screen Continuity & Component Registry (`design-lock.mjs`)
Solves the #1 failure mode of LLM coding in multi-page applications: **Design Drift** and **Component Amnesia**.
- **Screen 1:** Automatically extracts reusable primitives (`Calendar`, `NavSegment`, `SegmentedSwitch`, `Modal`, `Scrubber`) into `components/ui/<Name>.tsx` and locks the design contract in `.ui-design-lock.json`.
- **Screen 2..N:** Locks 100% of the CSS tokens, fonts, and radii from Screen 1. When the user asks for a calendar on Screen 20, the agent queries `design-lock.mjs find <dir> calendar` and imports the existing component rather than creating a duplicate.
- **Auditor Verification:** Automatically fails any screen with `token-drift` or `duplicate-primitive`.

### 4. The 3 Anti-Slop Computational Laws
Enforced automatically by `audit-ui.mjs`, `audit-ai-ux.mjs`, and `audit-sonic.mjs`:
1. **No AI Gradient Law (`anti-slop-gradient`):** Zero generic `from-purple-500 to-indigo-600` Tailwind gradients. Uses perceptual OKLCH color spaces.
2. **No Pastel Pill Badge Soup (`anti-slop-pill-badge`):** Completely bans floating pastel `border-radius: 999px` capsules for status, risk, or category tags. Enforces architectural 1px hairline dividers, naked monospace text, and 6px solid geometric indicators (`■`).
3. **The Living Motion Law (`static-dead-ui`):** Rejects any screen that looks like a static PDF. Enforces staggered entrance choreography (`@keyframes`), Web Animations API state morphing, real-time `requestAnimationFrame` counters, and tactile `:hover`/`:active` physics with `@media (prefers-reduced-motion: reduce)` compliance.

---

## 📸 Benchmark Visual Gallery

Every skill in the suite is backed by runnable, audited benchmark implementations in `evals/`:

### v1.1.0 Layman Prompt Refactor & Redesign Mode (`avant-garde-frontend`)
*VECTRA FREIGHT — Generated from a vague redesign prompt ("Refactor the current UI to a modern frontend"), audited with 0 issues (`--mode web --theme light`):*  
![VECTRA FREIGHT Dispatch Workbench](evals/shot-v2-dumb-prompt-desktop.png)

### v1.1.0 Editorial Bold Studio & Procedural Audio (`avant-garde-frontend` + `avant-garde-sonic-haptics`)
*KINETIK ACOUSTICS — Asymmetric split-stage archive & live Web Audio RT60 impulse chamber, audited across both `--mode web` and `--mode sonic`:*  
![KINETIK ACOUSTICS Split-Stage Studio](evals/shot-v2-editorial-bold-desktop.png)

### Sunlit Architectural Daylight & Reusable Calendar (`avant-garde-frontend`)
*Evaluated on Lumina Atelier Dermatology (Screen 1 → Screen 2 continuity)*  
![Lumina Atelier Desktop](evals/shot-layman-clinic-desktop.png)  
*Screen 2: Reusing LuminaCalendar & LuminaNavPill with zero design drift:*  
![Lumina Atelier Screen 2](evals/shot-layman-clinic-screen2.png)

### Post-Chat Redline & Epistemic Grounding (`avant-garde-ai-ux`)
*Evaluated on Veritas Clause Contract Workbench (No pill badges, inline semantic diffs, tool trace):*  
![Veritas Clause Desktop](evals/shot-ai-ux-desktop.png)

### Zero-Asset Procedural Acoustics & ADSR Scope (`avant-garde-sonic-haptics`)
*Evaluated on Tonwerk T-1000 Braun Industrial Sound Laboratory:*  
![Tonwerk T-1000 Desktop](evals/shot-sonic-desktop.png)

### Hardware Instrument & Multi-Pane Studio (`avant-garde-desktop`)
*Evaluated on HexRack Studio:*  
![HexRack Desktop App](evals/shot-desktop-app.png)

### 60fps WebGL2 Aspect-Correct Procedural Shaders (`avant-garde-motion-shaders`)
*Evaluated on Aether Shader Stage:*  
![Aether Shader Desktop](evals/shot-shader-desktop.png)

### Editorial Telemetry & Scientific Observatory (`avant-garde-data-viz`)
*Evaluated on Pelagic Observatory:*  
![Pelagic Observatory Desktop](evals/shot-dataviz-desktop.png)

### Pocket Instrument & Rotary Dial (`avant-garde-mobile-tactile`)
*Evaluated on Lux Rangefinder (100dvh safe-area):*  
<img src="evals/shot-mobile-tactile.png" width="360" alt="Lux Rangefinder Mobile" />

---

## 🛠️ CLI Reference & Power-User Tools

The suite includes zero-dependency CLI tools for testing, auditing, and color science:

### 1. Anti-Slop & Domain Auditors
Audit any project directory, single component file, or live localhost URL across all 7 domain modes (`web`, `desktop`, `ai-ux`, `sonic`, `shaders`, `dataviz`, `mobile`):
```bash
# Web applications (OKLCH, anti-slop gradients, living motion, zero pill-badge soup):
npx avant-garde-skills audit ./src --mode web

# Light-theme editorial / SaaS check with external OKLCH token stylesheet:
npx avant-garde-skills audit ./src/Page.tsx --mode web --theme light --tokens ./src/globals.css

# Domain-specialized modes:
npx avant-garde-skills audit ./src --mode desktop
npx avant-garde-skills audit ./src --mode ai-ux
npx avant-garde-skills audit ./src --mode sonic
npx avant-garde-skills audit ./src --mode shaders
npx avant-garde-skills audit ./src --mode dataviz
npx avant-garde-skills audit ./src --mode mobile
```

### 2. Multi-Screen Design Lock (`design-lock`)
Prevent design drift and reuse existing UI components across screens:
```bash
# Check current locked contract and registered components:
npx avant-garde-skills lock status ./src

# Scan Screen 1 and lock its design tokens & primitives:
npx avant-garde-skills lock scan ./src --name "my-app" --archetype "editorial-atelier" --write

# Search for existing reusable components (e.g., calendar, modal, slider):
npx avant-garde-skills lock find ./src "calendar"

# Verify all multi-screen pages adhere to the locked contract (0 token-drift):
npx avant-garde-skills lock verify ./src
```

### 3. Creative Constraints & Archetype Drawer
Draw creative rules filtered by domain to break out of design blocks:
```bash
# Editorial Bold default (domain-specific, contemporary, usability-safe):
node avant-garde-frontend/scripts/constraints.mjs 2 --domain saas   # saas|ecommerce|editorial|portfolio|wellness

# Wild mode (experimental, convention-breaking art direction):
node avant-garde-frontend/scripts/constraints.mjs 2 --wild
```

### 4. Perceptual Color Math & APCA Contrast Calculator
Verify color tokens with zero dependencies:
```bash
# Check WCAG 2 ratio + APCA (Lc) contrast for text on background:
node avant-garde-frontend/scripts/palette.mjs contrast "#11141B" "#F8FAFC"

# Generate an 11-step OKLCH color ramp with gamut clamping:
node avant-garde-frontend/scripts/palette.mjs ramp "#18583F" brand

# Generate dark surface elevations and text tokens:
node avant-garde-frontend/scripts/palette.mjs surfaces "#18583F"
```

---

## 📄 License

MIT © 2026 Gabriel-Programacoes. Free to use, adapt, and build studio-grade software.
