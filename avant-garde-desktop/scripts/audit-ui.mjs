#!/usr/bin/env node
// Computational UI & Anti-Slop Auditor for avant-garde skills.
// Supports static source auditing (zero-dep) and live URL DOM auditing (via Playwright if installed).
// Usage:
//   node audit-ui.mjs <dir-or-file> [--mode web|desktop] [--theme auto|light] [--tokens <css-file>]
//   node audit-ui.mjs <http://localhost:3000> [--mode web|desktop]
//   node audit-ui.mjs test

import fs from 'node:fs';
import path from 'node:path';
import { verifyProjectContinuity } from './design-lock.mjs';

function countEqualGrids(content) {
  let count = 0;
  // Treat multiple responsive grid-cols-* classes inside a single class/className attribute as 1 grid.
  const stripped = content.replace(
    /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`|\{((?:[^{}]|\{[^}]*\})*)\})/g,
    (full, q1, q2, q3, q4) => {
      const val = q1 ?? q2 ?? q3 ?? q4 ?? '';
      if (/\bgrid-cols-[34]\b/.test(val)) {
        count++;
        return '';
      }
      return full;
    }
  );
  const bareTailwind = stripped.match(/\bgrid-cols-[34]\b/g) || [];
  const cssRepeat = stripped.match(/grid-template-columns\s*:\s*repeat\(\s*[34]\s*,/g) || [];
  return count + bareTailwind.length + cssRepeat.length;
}

export function auditSource(content, filename = 'index.tsx', mode = 'web', theme = 'auto', extraTokens = '') {
  const issues = [];
  const isTsx = /\.(tsx|jsx)$/.test(filename);
  const isSingleScriptModule = filename !== 'combined.bundle' && /\.(tsx|jsx|ts|js)$/.test(filename);

  // 1. JSX attribute bug check
  if (isTsx && /\sclass=["']/.test(content)) {
    issues.push({ severity: 'error', rule: 'jsx-class-attr', msg: 'Found HTML `class=` attribute inside JSX/TSX; use `className=`.' });
  }

  // 2. Anti-AI-Slop checks
  if (/(from|via|to)-(purple|indigo|violet)-(500|600)/.test(content) && !content.includes('/* allow-purple */')) {
    issues.push({ severity: 'error', rule: 'anti-slop-gradient', msg: 'Generic AI purple/indigo Tailwind gradient detected.' });
  }
  // Ban AI "Pastel Pill / Badge Soup" (rounded-full / 999px lozenge tags for status, eyebrows, or metadata)
  const pillBadgeClasses = /\.(eyebrow-pill|brand-tag|status-pill|grounding-pill|risk-badge|doc-badge)\b|(?:class(?:Name)?=["'`][^"'`>]*\b(?:badge|tag|status|eyebrow|risk|category|metadata)\b[^"'`>]*\brounded-(?:full|lg)\b|class(?:Name)?=["'`][^"'`>]*\brounded-(?:full|lg)\b[^"'`>]*\b(?:badge|tag|status|eyebrow|risk|category|metadata)\b)/i.test(content);
  const coloredPillLabels = [...content.matchAll(/<(?:span|small|label)\b[^>]*\bclass(?:Name)?=["'`]([^"'`>]*)/gi)].some(([, classes]) => /\brounded-full\b/.test(classes) && /\bbg-/.test(classes));
  const lozengeRadiusCount = (content.match(/border-radius:\s*9999?px/g) || []).length;
  if (pillBadgeClasses || coloredPillLabels || lozengeRadiusCount > 2) {
    issues.push({
      severity: 'error',
      rule: 'anti-slop-pill-badge',
      msg: `Detected AI "Pill/Badge Soup" (${lozengeRadiusCount} lozenge 999px rules or pill-badge classes). Replace floating pastel rounded-full tags with naked monospace ledger text, 6px geometric status dots, hairline rules, or inline superscripts.`,
    });
  }
  if (/backdrop-blur-(xl|2xl|3xl)|blur\(\s*[2-9]\dpx\s*\)/.test(content)) {
    const hasOpticalCraft = /saturate\(|inset\s+0\s+1px|allow-glass/.test(content);
    if (!hasOpticalCraft) {
      issues.push({
        severity: mode === 'desktop' ? 'error' : 'warn',
        rule: 'unrefined-glassmorphism',
        msg: 'Heavy backdrop blur used without optical refraction (`saturate(180%)` or specular `inset 0 1px` rim). Elevate to refractive glass or use solid OKLCH surfaces.',
      });
    }
  }
  if (!/oklch\(/i.test(`${content}\n${extraTokens}`)) {
    issues.push({
      severity: isSingleScriptModule ? 'warn' : 'error',
      rule: 'oklch-tokens',
      msg: isSingleScriptModule
        ? 'No OKLCH color tokens detected in single component file (pass --tokens <css-file> if defined globally).'
        : 'No OKLCH color tokens detected in source.',
    });
  }

  const equalGrids = countEqualGrids(content);
  if (filename !== 'combined.bundle' && equalGrids >= 2) {
    issues.push({ severity: 'error', rule: 'saas-layout-monoculture', msg: `${equalGrids} equal three/four-column grids detected. Use a layout suited to the domain.` });
  }
  const darkBackgrounds = [...content.matchAll(/(?:\bbg-\[\s*['"]?|background(?:-color)?\s*:\s*)#([\da-f]{3}|[\da-f]{6})(?=[\]'"\s;/])/gi)];
  if (theme === 'light' && darkBackgrounds.some(([, hex]) => {
    const digits = hex.length === 3 ? [...hex].map((d) => d + d) : hex.match(/../g);
    return digits.every((d) => parseInt(d, 16) < 64);
  })) {
    issues.push({ severity: 'error', rule: 'theme-polarity', msg: 'Dark hardcoded background conflicts with requested light theme. Use semantic surface tokens.' });
  }

  // 3. Living Motion & Micro-Interaction Law (Never ship a static PDF)
  const hasChoreography = /(@keyframes|\.animate\(|requestAnimationFrame|gsap|ScrollTrigger|motion\.|transition\s*:|transition-(all|transform|colors|opacity))/.test(content);
  const hasTactileStates = /(:hover|:active|hover:|active:|onPointerMove|onMouseMove)/.test(content);
  if (!hasChoreography || !hasTactileStates) {
    issues.push({
      severity: 'error',
      rule: 'static-dead-ui',
      msg: 'Interface lacks living motion or tactile hover/active states. Every screen must include entrance/state choreography (@keyframes, WAAPI .animate, or rAF) and :hover/:active micro-interactions.',
    });
  }

  // 4. Mode-specific checks
  if (mode === 'web') {
    if (/(@keyframes|\.animate\(|gsap|ScrollTrigger|Lenis|motion\.)/.test(content) && !/prefers-reduced-motion/.test(content)) {
      issues.push({ severity: 'error', rule: 'reduced-motion', msg: 'Animations used without `prefers-reduced-motion` guard.' });
    }
  } else if (mode === 'desktop') {
    if (!/app-region:\s*drag/.test(content)) {
      issues.push({ severity: 'error', rule: 'desktop-drag-region', msg: 'Missing `-webkit-app-region: drag` on custom titlebar.' });
    }
    if (/app-region:\s*drag/.test(content) && !/app-region:\s*no-drag/.test(content)) {
      issues.push({ severity: 'error', rule: 'desktop-nodrag-children', msg: 'Found `drag` region without `no-drag` on interactive child controls.' });
    }
    if (!/tabular-nums/.test(content)) {
      issues.push({ severity: 'error', rule: 'desktop-tabular-nums', msg: 'Missing `tabular-nums` for jitter-free numeric readouts.' });
    }
    if (!/select-none|user-select:\s*none/.test(content)) {
      issues.push({ severity: 'error', rule: 'desktop-user-select', msg: 'Missing `select-none` / `user-select: none` on desktop chrome.' });
    }
    if (!/overflow-hidden|overflow:\s*hidden/.test(content)) {
      issues.push({ severity: 'warn', rule: 'desktop-fixed-viewport', msg: 'Desktop shell should lock viewport overflow (`h-screen overflow-hidden`).' });
    }
  }

  return issues;
}

function collectFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  const out = [];
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (['node_modules', '.next', 'dist', '.git'].includes(entry.name)) continue;
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (/\.(tsx|jsx|ts|js|css|html|vue|svelte)$/.test(entry.name)) out.push(full);
  }
  return out;
}

async function auditUrl(url, mode) {
  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    throw new Error('Playwright not installed in current project. Run static source audit or `npm i -D playwright`.');
  }
  let browser;
  try {
    browser = await chromium.launch();
  } catch {
    try {
      browser = await chromium.launch({ channel: 'msedge' });
    } catch {
      browser = await chromium.launch({ channel: 'chrome' });
    }
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const report = await page.evaluate((m) => {
    const issues = [];
    const docEl = document.documentElement;
    if (docEl.scrollWidth > docEl.clientWidth + 2) {
      issues.push({ severity: 'error', rule: 'horizontal-overflow', msg: `Document overflows horizontally (${docEl.scrollWidth}px > ${docEl.clientWidth}px).` });
    }
    if (m === 'desktop') {
      const bodyStyle = getComputedStyle(document.body);
      if (bodyStyle.overflowY !== 'hidden' && docEl.scrollHeight > docEl.clientHeight + 2) {
        issues.push({ severity: 'error', rule: 'desktop-page-scroll', msg: 'Desktop app body scrolls like a web page instead of locking viewport.' });
      }
      const interactiveInDrag = [...document.querySelectorAll('button, input, a, [role="button"]')].filter((el) => {
        const s = getComputedStyle(el);
        return s.webkitAppRegion === 'drag';
      });
      if (interactiveInDrag.length > 0) {
        issues.push({ severity: 'error', rule: 'drag-traps-button', msg: `${interactiveInDrag.length} interactive control(s) trapped inside -webkit-app-region: drag without no-drag.` });
      }
    } else {
      const h1 = document.querySelector('h1');
      if (h1) {
        const f = getComputedStyle(h1).fontFamily.toLowerCase();
        if (/^(inter|roboto|arial|system-ui|-apple-system)\b/.test(f)) {
          issues.push({ severity: 'warn', rule: 'generic-display-font', msg: `Hero <h1> uses default system/Inter font (${f.split(',')[0]}).` });
        }
      }
    }
    return issues;
  }, mode);

  await browser.close();
  return report;
}

function test() {
  const assert = (ok, msg) => { if (!ok) throw new Error(`FAIL: ${msg}`); };
  const badDesktop = `<div class="bg-gradient-to-r from-purple-500 to-indigo-600 backdrop-blur-2xl" style="-webkit-app-region: drag;">123</div>`;
  const issues = auditSource(badDesktop, 'App.tsx', 'desktop');
  assert(issues.some((i) => i.rule === 'jsx-class-attr'), 'detects class= in tsx');
  assert(issues.some((i) => i.rule === 'anti-slop-gradient'), 'detects purple gradient');
  assert(issues.some((i) => i.rule === 'desktop-nodrag-children'), 'detects missing no-drag');
  assert(issues.some((i) => i.rule === 'desktop-tabular-nums'), 'detects missing tabular-nums');

  const goodDesktop = `
    <div className="h-screen overflow-hidden select-none transition-transform hover:scale-100 active:scale-95" style={{ color: 'oklch(96% 0.01 250)' }}>
      <header style={{ WebkitAppRegion: 'drag' } as any} className="app-region: drag">
        <button className="app-region: no-drag tabular-nums">⌘K 120.4</button>
      </header>
    </div>`;
  const cleanIssues = auditSource(goodDesktop, 'App.tsx', 'desktop');
  assert(cleanIssues.filter((i) => i.severity === 'error').length === 0, 'clean desktop passes error checks');

  const rules = (source, theme, filename = 'Page.tsx', extraTokens = '') =>
    auditSource(source, filename, 'web', theme, extraTokens).filter((i) => i.severity === 'error').map((i) => i.rule);
  const allRules = (source, theme, filename = 'Page.tsx', extraTokens = '') =>
    auditSource(source, filename, 'web', theme, extraTokens);

  assert(rules('<span className="status rounded-full bg-[#c5a059]/10">Live</span>').includes('anti-slop-pill-badge'), 'detects arbitrary-color pill badge');
  assert(rules('<span className="rounded-full bg-[#c5a059]/10">Live</span>').includes('anti-slop-pill-badge'), 'detects unlabeled colored pill');
  assert(rules('<span className="rounded-lg bg-[#12161f] risk">High</span>').includes('anti-slop-pill-badge'), 'detects rounded-lg risk badge');
  assert(!rules('<button className="rounded-full bg-[#c5a059]/10">Play</button>').includes('anti-slop-pill-badge'), 'allows round action button');

  const singleFileOklch = allRules('<div className="hover:opacity-50 @keyframes"></div>', 'auto', 'Page.tsx');
  assert(singleFileOklch.some((i) => i.rule === 'oklch-tokens' && i.severity === 'warn'), 'single .tsx without OKLCH emits warn');
  assert(rules('<div className="hover:opacity-50 @keyframes"></div>', 'auto', 'combined.bundle').includes('oklch-tokens'), 'bundle without OKLCH blocks');
  assert(rules('.box { color: #000; }', 'auto', 'styles.css').includes('oklch-tokens'), 'css file without OKLCH blocks');
  assert(!allRules('<div className="hover:opacity-50 @keyframes"></div>', 'auto', 'Page.tsx', ':root { --paper: oklch(97% 0.01 80); }').some((i) => i.rule === 'oklch-tokens'), 'external --tokens satisfies OKLCH check');

  assert(rules('<div className="hover:opacity-50 @keyframes" style={{ color: "oklch(90% 0.1 40)" }} />').includes('reduced-motion'), 'missing reduced-motion blocks');
  assert(rules('grid-cols-3 grid-cols-4').includes('saas-layout-monoculture'), 'repeated equal grids block');
  assert(!rules('grid-cols-3').includes('saas-layout-monoculture'), 'single equal grid allowed');
  assert(!rules('<div className="grid md:grid-cols-3 lg:grid-cols-4" />').includes('saas-layout-monoculture'), 'responsive breakpoints on same element count as 1 grid');
  assert(rules('<div className="grid-cols-3" /><div className="grid-cols-4" />').includes('saas-layout-monoculture'), 'two separate equal-grid elements block');

  assert(rules('bg-[#080a0f]', 'light').includes('theme-polarity'), 'dark background blocks in light theme');
  assert(rules('bg-[#12161f]', 'light').includes('theme-polarity'), 'arbitrary dark background blocks in light theme');
  assert(!rules('color: #0a0a0a', 'light').includes('theme-polarity'), 'dark text allowed in light theme');
  console.log('All audit-ui checks passed.');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const args = process.argv.slice(2);
  if (args[0] === 'test') {
    test();
    process.exit(0);
  }

  const modeIdx = args.indexOf('--mode');
  const mode = modeIdx !== -1 && args[modeIdx + 1] ? args[modeIdx + 1].toLowerCase() : 'web';
  const themeIdx = args.indexOf('--theme');
  const theme = themeIdx !== -1 && args[themeIdx + 1] ? args[themeIdx + 1].toLowerCase() : 'auto';
  const tokensIdx = args.indexOf('--tokens');
  const tokensPath = tokensIdx !== -1 && args[tokensIdx + 1] ? args[tokensIdx + 1] : null;
  const target = args.find(
    (a, i) =>
      !a.startsWith('--') &&
      (modeIdx === -1 || i !== modeIdx + 1) &&
      (themeIdx === -1 || i !== themeIdx + 1) &&
      (tokensIdx === -1 || i !== tokensIdx + 1)
  );

  if (!target) {
    console.log('Usage: node audit-ui.mjs <dir|file|url> [--mode web|desktop] [--theme auto|light] [--tokens <css-file>] | test');
    process.exit(0);
  }

  (async () => {
    try {
      let issues = [];
      if (/^https?:\/\//.test(target)) {
        issues = await auditUrl(target, mode);
      } else {
        const extraTokens = tokensPath && fs.existsSync(tokensPath) ? fs.readFileSync(tokensPath, 'utf8') : '';
        const stat = fs.statSync(target);
        if (stat.isFile()) {
          issues = auditSource(fs.readFileSync(target, 'utf8'), target, mode, theme, extraTokens);
        } else {
          const files = collectFiles(target);
          const combined = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
          issues = auditSource(combined, 'combined.bundle', mode, theme, extraTokens);
          for (const f of files) {
            for (const issue of auditSource(fs.readFileSync(f, 'utf8'), f, mode, theme, extraTokens)) {
              if (['jsx-class-attr', 'saas-layout-monoculture'].includes(issue.rule)) {
                issues.push({ ...issue, msg: `${path.basename(f)}: ${issue.msg}` });
              }
            }
          }
          // If a .ui-design-lock.json contract exists in the target directory, enforce multi-screen continuity & component reuse
          if (fs.existsSync(path.join(target, '.ui-design-lock.json'))) {
            const lockCheck = verifyProjectContinuity(target);
            for (const li of lockCheck.issues) {
              issues.push({
                severity: li.severity.toLowerCase(),
                rule: li.rule,
                msg: `${li.file ? li.file + ': ' : ''}${li.message}`,
              });
            }
          }
        }
        // Deduplicate by rule+msg
        issues = [...new Map(issues.map((i) => [`${i.rule}:${i.msg}`, i])).values()];
      }

      if (issues.length === 0) {
        console.log(`PASS (${mode} mode): 0 issues found.`);
      } else {
        for (const i of issues) console.log(`[${i.severity.toUpperCase()}] (${i.rule}) ${i.msg}`);
        if (issues.some((i) => i.severity === 'error')) process.exit(1);
      }
    } catch (e) {
      console.error(e.message);
      process.exit(1);
    }
  })();
}
