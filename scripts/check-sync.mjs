#!/usr/bin/env node
// Verifies (or syncs with --write) shared scripts copied across the 7 public skills.
// Canonical source: avant-garde-frontend/scripts/

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CANONICAL_DIR = path.join(ROOT, 'avant-garde-frontend', 'scripts');

const ALL_PUBLIC_SKILLS = [
  'avant-garde-frontend',
  'avant-garde-desktop',
  'avant-garde-motion-shaders',
  'avant-garde-data-viz',
  'avant-garde-mobile-tactile',
  'avant-garde-ai-ux',
  'avant-garde-sonic-haptics',
];

const SYNC_TARGETS = [
  { file: 'palette.mjs', skills: ALL_PUBLIC_SKILLS },
  { file: 'design-lock.mjs', skills: ALL_PUBLIC_SKILLS },
  { file: 'audit-ui.mjs', skills: ['avant-garde-frontend', 'avant-garde-desktop'] },
];

const sha256 = (filePath) => crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');

const writeMode = process.argv.includes('--write');
let drifted = 0;

for (const { file, skills } of SYNC_TARGETS) {
  const srcPath = path.join(CANONICAL_DIR, file);
  const srcHash = sha256(srcPath);

  for (const skill of skills) {
    if (skill === 'avant-garde-frontend') continue;
    const destPath = path.join(ROOT, skill, 'scripts', file);
    const exists = fs.existsSync(destPath);
    const matches = exists && sha256(destPath) === srcHash;

    if (!matches) {
      if (writeMode) {
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.copyFileSync(srcPath, destPath);
        console.log(`Synced ${path.relative(ROOT, destPath)}`);
      } else {
        console.error(`DRIFT: ${path.relative(ROOT, destPath)} differs from ${path.relative(ROOT, srcPath)}`);
        drifted++;
      }
    }
  }
}

if (!writeMode) {
  if (drifted > 0) {
    console.error(`\n${drifted} drifted script(s) found. Run "node scripts/check-sync.mjs --write" to sync.`);
    process.exit(1);
  }
  console.log('All shared scripts are in sync.');
}
