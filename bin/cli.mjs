#!/usr/bin/env node
/**
 * Avant-Garde Skills Suite — CLI Installer & Tooling
 * Zero external dependencies.
 *
 * Usage:
 *   npx avant-garde-skills
 *   npx avant-garde-skills install [<skill-name>...] [--agent <gemini|claude|agents|codex> | --all-agents] [--dest <path>]
 *   npx avant-garde-skills list
 *   npx avant-garde-skills audit <path> [--mode web|desktop|ai-ux|sonic|shaders|dataviz|mobile]
 *   npx avant-garde-skills lock <status|scan|find|verify> <path> [options]
 *   npx avant-garde-skills test
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SKILL_DIRS = [
  'avant-garde-frontend',
  'avant-garde-desktop',
  'avant-garde-motion-shaders',
  'avant-garde-data-viz',
  'avant-garde-mobile-tactile',
  'avant-garde-ai-ux',
  'avant-garde-sonic-haptics',
];

const SKILL_METADATA = {
  'avant-garde-frontend': {
    name: 'Avant-Garde Frontend',
    desc: 'Editorial web craft, Layman-to-Studio translator, APCA contrast, anti-slop rules, design-lock continuity.',
  },
  'avant-garde-desktop': {
    name: 'Avant-Garde Desktop',
    desc: 'Hardware instruments & hyper-productivity desktop software (Tauri, Electron), scrubbers, window chrome.',
  },
  'avant-garde-motion-shaders': {
    name: 'Avant-Garde Motion & Shaders',
    desc: 'WebGL2 aspect-correct GLSL, Bayer dithering, liquid domain warp, spring physics, scroll choreography.',
  },
  'avant-garde-data-viz': {
    name: 'Avant-Garde Data Visualization',
    desc: 'Tufte/Lupi editorial journalism, OKLCH perceptual scales, ridgeline charts, 60fps Canvas/SVG telemetry.',
  },
  'avant-garde-mobile-tactile': {
    name: 'Avant-Garde Mobile Tactile',
    desc: 'Pocket instruments, 100dvh safe-area shells, rotary thumb dials, spring-snapping bottom sheets, haptics.',
  },
  'avant-garde-ai-ux': {
    name: 'Avant-Garde AI UX',
    desc: 'Post-chat workbenches, inline semantic diffs (<del>/<ins>), bidirectional citations, reasoning telemetry.',
  },
  'avant-garde-sonic-haptics': {
    name: 'Avant-Garde Sonic & Haptics',
    desc: 'Zero-asset Web Audio API foley synthesis (<2KB), physical relay/ceramic transients, ADSR oscilloscope.',
  },
};

const AUDIT_SCRIPTS = {
  web: { script: path.join(ROOT_DIR, 'avant-garde-frontend', 'scripts', 'audit-ui.mjs'), passMode: true },
  desktop: { script: path.join(ROOT_DIR, 'avant-garde-frontend', 'scripts', 'audit-ui.mjs'), passMode: true },
  'ai-ux': { script: path.join(ROOT_DIR, 'avant-garde-ai-ux', 'scripts', 'audit-ai-ux.mjs'), passMode: false },
  sonic: { script: path.join(ROOT_DIR, 'avant-garde-sonic-haptics', 'scripts', 'audit-sonic.mjs'), passMode: false },
  shaders: { script: path.join(ROOT_DIR, 'avant-garde-motion-shaders', 'scripts', 'audit-shaders.mjs'), passMode: false },
  dataviz: { script: path.join(ROOT_DIR, 'avant-garde-data-viz', 'scripts', 'audit-dataviz.mjs'), passMode: false },
  mobile: { script: path.join(ROOT_DIR, 'avant-garde-mobile-tactile', 'scripts', 'audit-mobile.mjs'), passMode: false },
};

export function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (['node_modules', '.git', '.tmp'].includes(entry)) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    // Preserve user's existing anti-repetition log on reinstall/update
    if (path.basename(src) === 'history.md' && fs.existsSync(dest)) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

export function getAgentTargets(home = os.homedir()) {
  return [
    { id: 'gemini', name: 'Gemini CLI / Antigravity', parentDir: path.join(home, '.gemini'), baseDir: path.join(home, '.gemini', 'skills') },
    { id: 'claude', name: 'Claude Code', parentDir: path.join(home, '.claude'), baseDir: path.join(home, '.claude', 'skills') },
    { id: 'agents', name: 'Agents / OpenAI', parentDir: path.join(home, '.agents'), baseDir: path.join(home, '.agents', 'skills') },
    { id: 'codex', name: 'Codex CLI', parentDir: path.join(home, '.codex'), baseDir: path.join(home, '.codex', 'skills') },
  ];
}

export function resolveTargets(args, home = os.homedir()) {
  const destIdx = args.indexOf('--dest');
  if (destIdx >= 0) {
    const destVal = args[destIdx + 1];
    if (!destVal || destVal.startsWith('--')) {
      throw new Error('Missing path after --dest.');
    }
    return [{ id: 'custom', name: 'Custom Destination', baseDir: path.resolve(destVal) }];
  }

  const allAgents = getAgentTargets(home);
  const agentIdx = args.indexOf('--agent');
  if (agentIdx >= 0) {
    const agentVal = (args[agentIdx + 1] || '').toLowerCase();
    if (!agentVal || agentVal.startsWith('--')) {
      throw new Error(`Missing value after --agent. Valid agents: ${allAgents.map((a) => a.id).join(', ')}`);
    }
    const selected = allAgents.filter((a) => a.id === agentVal);
    if (selected.length === 0) {
      throw new Error(`Unknown agent "${args[agentIdx + 1]}". Valid agents: ${allAgents.map((a) => a.id).join(', ')}`);
    }
    return selected;
  }

  if (args.includes('--all-agents')) {
    return allAgents;
  }

  const detected = allAgents.filter((a) => fs.existsSync(a.parentDir) || fs.existsSync(a.baseDir));
  if (detected.length === 0) {
    throw new Error(
      'No installed AI agent directories detected (~/.gemini, ~/.claude, ~/.agents, ~/.codex). ' +
      'Pass --agent <gemini|claude|agents|codex>, --dest <dir>, or --all-agents to create them.'
    );
  }
  return detected;
}

export function resolveAuditInvocation(args) {
  let mode = 'web';
  const stripped = [];
  let hasPositional = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--mode') {
      const next = args[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error(`Missing value after --mode. Valid modes: ${Object.keys(AUDIT_SCRIPTS).join(', ')}`);
      }
      mode = next.toLowerCase();
      i++;
    } else if (arg.startsWith('--mode=')) {
      mode = arg.slice('--mode='.length).toLowerCase();
    } else if (arg === '--theme' || arg === '--tokens') {
      stripped.push(arg);
      if (args[i + 1] && !args[i + 1].startsWith('--')) {
        stripped.push(args[++i]);
      }
    } else {
      if (!arg.startsWith('--')) hasPositional = true;
      stripped.push(arg);
    }
  }

  const entry = AUDIT_SCRIPTS[mode];
  if (!entry) {
    throw new Error(`Unknown audit mode "${mode}". Valid modes: ${Object.keys(AUDIT_SCRIPTS).join(', ')}`);
  }

  const forwarded = hasPositional ? [...stripped] : ['.', ...stripped];
  if (entry.passMode) {
    forwarded.push('--mode', mode);
  }
  return { mode, script: entry.script, args: forwarded };
}

function printBanner() {
  console.log(`
\x1b[1m\x1b[38;2;221;82;36m  █████╗ ██╗   ██╗ █████╗ ███╗   ██╗████████╗     ██████╗  █████╗ ██████╗ ██████╗ ███████╗
 ██╔══██╗██║   ██║██╔══██╗████╗  ██║╚══██╔══╝    ██╔════╝ ██╔══██╗██╔══██╗██╔══██╗██╔════╝
 ███████║██║   ██║███████║██╔██╗ ██║   ██║       ██║  ███╗███████║██████╔╝██║  ██║█████╗  
 ██╔══██║╚██╗ ██╔╝██╔══██║██║╚██╗██║   ██║       ██║   ██║██╔══██║██╔══██╗██║  ██║██╔══╝  
 ██║  ██║ ╚████╔╝ ██║  ██║██║ ╚████║   ██║       ╚██████╔╝██║  ██║██║  ██║██████╔╝███████╗
 ╚═╝  ╚═╝  ╚═══╝  ╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝        ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚══════╝\x1b[0m
 \x1b[2mThe Studio-Grade UI/UX Intelligence Suite for AI Coding Agents (Gemini, Claude, Codex, AGY)\x1b[0m
`);
}

function listSkills() {
  printBanner();
  console.log('\x1b[1mAvailable Avant-Garde Skills (7):\x1b[0m\n');
  for (const dir of SKILL_DIRS) {
    const meta = SKILL_METADATA[dir];
    console.log(`  \x1b[1m\x1b[38;2;24;88;63m● ${dir}\x1b[0m`);
    console.log(`    ${meta.desc}\n`);
  }
  console.log('\x1b[2mRun "npx avant-garde-skills install" to sync skills to detected AI agents.\x1b[0m');
}

function getValueFlagIndices(args) {
  const skip = new Set();
  for (let i = 0; i < args.length; i++) {
    if (['--dest', '--agent'].includes(args[i]) && i + 1 < args.length) {
      skip.add(i + 1);
    }
  }
  return skip;
}

function installSkills(args) {
  printBanner();
  const valueIndices = getValueFlagIndices(args);
  const targetSkills = args.filter((a, i) => !a.startsWith('--') && !valueIndices.has(i) && SKILL_DIRS.includes(a));
  const unknownSkills = args.filter((a, i) => !a.startsWith('--') && !valueIndices.has(i) && !SKILL_DIRS.includes(a));
  if (unknownSkills.length > 0) {
    console.error(`\x1b[31mError:\x1b[0m Unknown skill(s): ${unknownSkills.join(', ')}`);
    console.error(`Available skills: ${SKILL_DIRS.join(', ')}`);
    process.exit(1);
  }
  const skillsToInstall = targetSkills.length > 0 ? targetSkills : SKILL_DIRS;

  let targets;
  try {
    targets = resolveTargets(args);
  } catch (err) {
    console.error(`\x1b[31mError:\x1b[0m ${err.message}`);
    process.exit(1);
  }

  console.log(`Installing ${skillsToInstall.length} skill(s) across ${targets.length} target environment(s):\n`);

  let totalCopied = 0;
  for (const target of targets) {
    console.log(`\x1b[1m→ ${target.name}\x1b[0m (${target.baseDir})`);
    try {
      fs.mkdirSync(target.baseDir, { recursive: true });
      for (const skill of skillsToInstall) {
        const src = path.join(ROOT_DIR, skill);
        const dest = path.join(target.baseDir, skill);
        if (fs.existsSync(src)) {
          copyRecursive(src, dest);
          console.log(`  \x1b[32m✓\x1b[0m ${skill}`);
          totalCopied++;
        }
      }
    } catch (err) {
      console.log(`  \x1b[31m✗\x1b[0m Error writing to ${target.baseDir}: ${err.message}`);
    }
    console.log('');
  }

  console.log(`\x1b[1m\x1b[32mSuccess!\x1b[0m Sourced ${totalCopied} skill installations.`);
  console.log('Your agents now possess studio-grade UI/UX intelligence.');
}

async function runAudit(args) {
  let invocation;
  try {
    invocation = resolveAuditInvocation(args);
  } catch (err) {
    console.error(`\x1b[31mError:\x1b[0m ${err.message}`);
    process.exit(1);
  }
  const { spawn } = await import('node:child_process');
  const proc = spawn(process.execPath, [invocation.script, ...invocation.args], { stdio: 'inherit' });
  proc.on('exit', (code) => process.exit(code || 0));
}

async function runLock(args) {
  const lockScript = path.join(ROOT_DIR, 'avant-garde-frontend', 'scripts', 'design-lock.mjs');
  const { spawn } = await import('node:child_process');
  const proc = spawn(process.execPath, [lockScript, ...args], { stdio: 'inherit' });
  proc.on('exit', (code) => process.exit(code || 0));
}

function runTests() {
  // 1. Audit mode routing
  for (const mode of Object.keys(AUDIT_SCRIPTS)) {
    const res = resolveAuditInvocation(['./src', '--mode', mode]);
    assert.ok(fs.existsSync(res.script), `Audit script exists for mode "${mode}"`);
    if (mode === 'web' || mode === 'desktop') {
      assert.ok(res.args.includes('--mode'), `Mode "${mode}" forwards --mode flag`);
    } else {
      assert.ok(!res.args.includes('--mode'), `Specialized mode "${mode}" strips --mode flag`);
    }
  }
  const resPrefixMode = resolveAuditInvocation(['--mode', 'sonic', './app']);
  assert.equal(resPrefixMode.mode, 'sonic');
  assert.deepEqual(resPrefixMode.args, ['./app']);
  assert.throws(() => resolveAuditInvocation(['./src', '--mode', 'unknown']), /Unknown audit mode/);

  // 2. Agent target resolution
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-cli-test-'));
  try {
    const fakeHome = path.join(tmpRoot, 'home');
    fs.mkdirSync(path.join(fakeHome, '.gemini'), { recursive: true });
    fs.mkdirSync(path.join(fakeHome, '.claude'), { recursive: true });

    const autoTargets = resolveTargets([], fakeHome);
    assert.deepEqual(autoTargets.map((t) => t.id), ['gemini', 'claude'], 'Detects only existing agent homes');

    const allTargets = resolveTargets(['--all-agents'], fakeHome);
    assert.equal(allTargets.length, 4, '--all-agents returns all 4 agent targets');

    assert.throws(() => resolveTargets(['--agent', 'invalid'], fakeHome), /Unknown agent/);

    const emptyHome = path.join(tmpRoot, 'empty-home');
    fs.mkdirSync(emptyHome, { recursive: true });
    assert.throws(() => resolveTargets([], emptyHome), /No installed AI agent directories detected/);

    // 3. History preservation on copyRecursive
    const destDir = path.join(tmpRoot, 'dest');
    const customHistPath = path.join(destDir, 'avant-garde-frontend', 'history.md');
    fs.mkdirSync(path.dirname(customHistPath), { recursive: true });
    const sentinel = '# Custom History\n2026-11-26 | my-app | sentinel\n';
    fs.writeFileSync(customHistPath, sentinel, 'utf8');

    copyRecursive(path.join(ROOT_DIR, 'avant-garde-frontend'), path.join(destDir, 'avant-garde-frontend'));
    assert.ok(fs.existsSync(path.join(destDir, 'avant-garde-frontend', 'SKILL.md')), 'Copies SKILL.md');
    assert.equal(fs.readFileSync(customHistPath, 'utf8'), sentinel, 'Preserves existing user history.md');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  console.log('All cli checks passed.');
}

function showHelp() {
  printBanner();
  console.log(`
Usage:
  npx avant-garde-skills [command] [options]

Commands:
  install [skills...]     Install skills to detected AI agents (~/.gemini, ~/.claude, ~/.agents, ~/.codex)
  list                    List all available avant-garde skills
  audit <path>            Run computational auditor on a directory, file, or URL
  lock <action> <dir>     Manage multi-screen design lock (status, scan, find, verify)
  test                    Run CLI self-tests
  help                    Show this help message

Options for install:
  --agent <name>          Target specific agent (gemini, claude, agents, codex)
  --all-agents            Install to all 4 agent directories even if not yet created
  --dest <dir>            Install to a custom directory instead of agent homes

Options for audit:
  --mode <mode>           web (default), desktop, ai-ux, sonic, shaders, dataviz, mobile
  --theme <auto|light>    Enforce light polarity in web mode
  --tokens <css-file>     Include external OKLCH token file when auditing single component files

Examples:
  npx avant-garde-skills install
  npx avant-garde-skills install avant-garde-frontend avant-garde-ai-ux --agent claude
  npx avant-garde-skills install --all-agents
  npx avant-garde-skills audit ./src --mode web
  npx avant-garde-skills audit ./src --mode sonic
  npx avant-garde-skills lock verify ./src
`);
}

// CLI router
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isMain) {
  const [cmd, ...rest] = process.argv.slice(2);

  switch (cmd) {
    case 'list':
    case 'ls':
      listSkills();
      break;
    case 'install':
    case 'sync':
    case 'add':
      installSkills(rest);
      break;
    case 'audit':
      await runAudit(rest);
      break;
    case 'lock':
      await runLock(rest);
      break;
    case 'test':
      runTests();
      break;
    case 'help':
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      if (!cmd || cmd.startsWith('--')) {
        installSkills(cmd ? [cmd, ...rest] : []);
      } else if (SKILL_DIRS.includes(cmd)) {
        installSkills([cmd, ...rest]);
      } else {
        console.log(`Unknown command: ${cmd}. Run "npx avant-garde-skills help" for available commands.`);
        process.exit(1);
      }
  }
}
