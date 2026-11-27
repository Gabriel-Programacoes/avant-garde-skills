#!/usr/bin/env node
// Draws creative constraints to elevate a design beyond generic AI templates while respecting usability.
// Default mode draws "Editorial Bold" studio craft rules (authored, high-contrast, usability-safe).
// Pass `--wild` for experimental/avant-garde art-direction rules that break web conventions.
// Usage: node constraints.mjs [count=2] [--domain saas|ecommerce|editorial|portfolio|wellness] [--wild] | test

const CRAFT_DECK = {
  layout: [
    'Editorial Split-Stage: sticky narrative & action rail (38-42%) paired with a live interactive stage, ledger, or simulator canvas (58-62%).',
    'Asymmetric Bento Architecture: combine 1 dominant focal module (60%+ visual weight) with 2 compact live-telemetry or interactive utility modules; never stack equal 3/4-column card rows.',
    'Architectural Index & Margin Spine: anchor navigation and chapter indices along a crisp vertical margin rail separated by 1px hairline rules.',
    'Tactile Surface Stratification: layer base paper, raised work surface, and sunken input wells using tonal OKLCH steps and crisp 1px borders instead of heavy drop shadows.',
  ],
  color: [
    'Chromatic Dominant Hero: commit to 1 rich domain hue across key structural bands or typography, balanced by low-chroma tinted neutrals (0.01-0.02 C) — never raw #fff or #888.',
    'Obsidian Precision Contrast: near-black tinted studio ground (`oklch(14% 0.01 H)`) with razor-sharp 1px hairlines and 1 luminous signal accent capped at 10% screen area.',
    'Sunlit Architectural Polarity: warm limestone/paper ground (`oklch(97% 0.008 H)`) anchored by 1 high-contrast ink block (`oklch(16% 0.02 H)`) for the primary interactive simulator.',
    'Refractive Surface Accents: pair matte OKLCH surfaces with 1 translucent optical-glass floating control (`backdrop-filter: blur(16px) saturate(180%)` + 1px inner top specular rim) over real geometry.',
  ],
  type: [
    'Dramatic Display-to-Micro Contrast: pair monumental tight-leaded display headlines (`clamp(2.8rem, 6.5vw, 6rem)`, line-height `0.9`) with crisp `11px` uppercase monospace index labels (`01 // THESIS`).',
    'Numbers as Visual Evidence: render primary KPIs, prices, and live metrics in oversized `tabular-nums` display type with hairline unit superscripts.',
    'Editorial Serif + Precision Mono Pairing: pair an expressive serif (`Instrument Serif` or `Fraunces`) or wide grotesk (`Clash Display` / `Syne`) with `JetBrains Mono` for metadata and controls.',
  ],
  interaction: [
    'Live Interactive Artifact Above the Fold: ship a real working configurator, scenario scrubber, live filter, or stress matrix immediately in the first viewport — never static copy + CTA alone.',
    'Choreographed State Morphing: switching views or parameters interpolates numbers via `requestAnimationFrame` and morphs containers with `cubic-bezier(0.16, 1, 0.3, 1)` spring timing.',
    'Segmented Control Switcher: toggle scenarios or modes in place with a gliding active indicator bar (never floating rounded-full pill tag soup).',
  ],
};

const DOMAIN_DECKS = {
  saas: [
    { axis: 'layout', text: 'Zero-Fluff Command Workbench: open directly into operational controls, live tabular telemetry, and instant keyboard-filtered tables instead of a marketing hero.' },
    { axis: 'interaction', text: 'Inline Simulation & Diff Preview: let users scrub inputs, toggle scenarios, or preview live state deltas directly inside the primary canvas.' },
  ],
  ecommerce: [
    { axis: 'layout', text: 'Editorial Lookbook + Sticky Specification Ledger: pair full-bleed product framing with a fixed hairline material/sizing/price spec sheet.' },
    { axis: 'interaction', text: 'Tactile Variant Swatch & Live Spec Morph: switching finish, material, or edition updates palette accents, dimensions, and pricing in place without page reloads.' },
  ],
  editorial: [
    { axis: 'type', text: 'Print Broadsheet Rhythm: multi-column measure hierarchy, oversized pull-quotes, numbered margin footnotes, and strict 1px column rules.' },
    { axis: 'layout', text: 'Sticky Context Chapter Rail: keep reading position, section index, and margin annotations anchored while main narrative scrolls.' },
  ],
  portfolio: [
    { axis: 'layout', text: 'Curated Archive Index + Live Preview Stage: present projects as an interactive numbered ledger where hovering or selecting reveals media on a persistent stage.' },
    { axis: 'interaction', text: 'Signature Tactile Motion: apply scroll-velocity skew or pointer-reactive frame distortion to focal visual specimens.' },
  ],
  wellness: [
    { axis: 'color', text: 'Organic Mineral & Botanical Polarity: pair warm natural stone surfaces (`oklch(96.5% 0.01 82)`) with deep botanical forest or terracotta accents and crisp legibility.' },
    { axis: 'interaction', text: 'Interactive Protocol / Slot Selector: embed a live schedule picker, goal calibrator, or dosage estimator above the fold.' },
  ],
};

const WILD_DECK = {
  layout: [
    'Navigation is horizontal: the whole site scrolls sideways.',
    'Everything sits on a single fixed canvas; content changes in place, the page never scrolls.',
    'Use a 13-column grid and break it at least once per section.',
    'Content lives in the margins; the center of the screen stays mostly empty.',
    'The layout imitates a physical object (ticket, newspaper, dossier, scoreboard, label).',
  ],
  color: [
    'Only 2 colors, no tints. Hierarchy comes from scale and weight.',
    'Monochrome page; color appears only on interaction.',
    'Invert expectations: dark text on a saturated, bright background everywhere.',
  ],
  type: [
    'One typeface only, used in at least 4 extreme sizes.',
    'Text is set vertically or rotated in at least one key section.',
    'Mix a monospace with a high-contrast serif; no sans-serif at all.',
  ],
  interaction: [
    'Motion is mechanical: steps, snaps and stops instead of smooth easing.',
    'Every transition uses a mask or clip-path; no fades.',
    'The cursor is the main actor: it reveals, distorts or paints content.',
  ],
};

const rand = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const pick = (arr) => arr[rand(arr.length)];

export function draw(count = 2, wild = false, domain = null) {
  if (wild) {
    const axes = Object.keys(WILD_DECK);
    for (let i = axes.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [axes[i], axes[j]] = [axes[j], axes[i]];
    }
    const n = Math.min(axes.length, Math.max(1, count));
    return axes.slice(0, n).map((axis) => ({ axis, text: pick(WILD_DECK[axis]) }));
  }

  const normalizedDomain = domain ? domain.toLowerCase() : null;
  const domainCards = normalizedDomain && DOMAIN_DECKS[normalizedDomain] ? DOMAIN_DECKS[normalizedDomain] : [];
  const selected = [];
  const usedAxes = new Set();

  if (domainCards.length > 0 && count >= 1) {
    const card = pick(domainCards);
    selected.push({ axis: `${normalizedDomain}/${card.axis}`, text: card.text });
    usedAxes.add(card.axis);
  }

  const remainingAxes = Object.keys(CRAFT_DECK).filter((a) => !usedAxes.has(a));
  for (let i = remainingAxes.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [remainingAxes[i], remainingAxes[j]] = [remainingAxes[j], remainingAxes[i]];
  }

  for (const axis of remainingAxes) {
    if (selected.length >= Math.max(1, count)) break;
    selected.push({ axis, text: pick(CRAFT_DECK[axis]) });
  }
  return selected;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());
if (isMain) {
  const args = process.argv.slice(2);
  if (args[0] === 'test') {
    const defaultDraws = Array.from({ length: 25 }, () => draw(4, false)).flat();
    if (defaultDraws.some((d) => d.text.includes('scrolls sideways'))) {
      throw new Error('FAIL: default craft mode leaked wild sideways scroll');
    }
    const wildDraws = Array.from({ length: 25 }, () => draw(4, true)).flat();
    if (!wildDraws.some((d) => d.text.includes('sideways') || d.text.includes('2 colors'))) {
      throw new Error('FAIL: wild mode did not draw wild deck');
    }
    const saasDraws = Array.from({ length: 10 }, () => draw(2, false, 'saas')).flat();
    if (!saasDraws.some((d) => d.axis.startsWith('saas/'))) {
      throw new Error('FAIL: --domain saas did not draw domain-specific constraints');
    }
    const editorialDraws = Array.from({ length: 10 }, () => draw(2, false, 'editorial')).flat();
    if (!editorialDraws.some((d) => d.axis.startsWith('editorial/'))) {
      throw new Error('FAIL: --domain editorial did not draw domain-specific constraints');
    }
    console.log('All constraint checks passed (editorial-bold default + domains + wild mode).');
    process.exit(0);
  }

  const wild = args.includes('--wild');
  const domainIdx = args.indexOf('--domain');
  const domain = domainIdx !== -1 && args[domainIdx + 1] && !args[domainIdx + 1].startsWith('--') ? args[domainIdx + 1] : null;
  const numArg = args.find((a, i) => !a.startsWith('--') && (domainIdx === -1 || i !== domainIdx + 1));
  const count = +(numArg || 2);

  for (const { axis, text } of draw(count, wild, domain)) {
    console.log(`[${axis}] ${text}`);
  }
}
