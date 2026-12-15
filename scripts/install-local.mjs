#!/usr/bin/env node
import { lstatSync, mkdirSync, readlinkSync, symlinkSync, unlinkSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const home = homedir();

const targets = [
  join(home, '.agents', 'skills', 'brief-director'),
  join(home, '.claude', 'skills', 'brief-director'),
  join(home, '.codex', 'skills', 'brief-director'),
  join(home, '.gemini', 'config', 'skills', 'brief-director'),
];

const t3AntigravityConfig = join(
  home,
  '.t3',
  'userdata',
  'providers',
  'antigravity',
  'ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32',
  'config',
  'skills'
);
if (existsSync(t3AntigravityConfig)) {
  targets.push(join(t3AntigravityConfig, 'brief-director'));
}

function ensureSymlink(linkPath, targetPath) {
  mkdirSync(dirname(linkPath), { recursive: true });
  try {
    const st = lstatSync(linkPath);
    if (st.isSymbolicLink()) {
      if (readlinkSync(linkPath) === targetPath) return 'ok';
      unlinkSync(linkPath);
    } else {
      throw new Error(`Refusing to overwrite non-symlink directory/file at ${linkPath}`);
    }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  symlinkSync(targetPath, linkPath, 'dir');
  return 'linked';
}

const results = targets.map(dest => ({
  target: dest,
  source: repoRoot,
  status: ensureSymlink(dest, repoRoot),
}));

console.log(JSON.stringify({ repoRoot, skillLinks: results }, null, 2));
