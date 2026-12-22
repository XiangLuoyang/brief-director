import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillPath = resolve(root, 'SKILL.md');
const refPath = resolve(root, 'references/framework-audits.md');
const planningPath = resolve(root, 'references/planning.md');

assert.ok(existsSync(skillPath), 'SKILL.md must exist');
assert.ok(existsSync(refPath), 'references/framework-audits.md must exist');
assert.ok(existsSync(planningPath), 'references/planning.md must exist');

const skill = readFileSync(skillPath, 'utf8');
const ref = readFileSync(refPath, 'utf8');
const planning = readFileSync(planningPath, 'utf8');

const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(skill);
assert.ok(fmMatch, 'SKILL.md must start with valid YAML frontmatter');
assert.match(fmMatch[1], /^name:\s*brief-director\s*$/m, 'name must be brief-director');
assert.match(fmMatch[1], /^description:\s*\S[^\r\n]*$/m, 'description must be non-empty');

// Reference wiring
assert.ok(skill.includes('references/framework-audits.md'), 'SKILL.md must reference framework-audits.md');
assert.ok(skill.includes('references/planning.md'), 'SKILL.md must reference planning.md');

// Dual-mode & 4-tier attention contract
assert.ok(skill.includes('Mode S') && skill.includes('Mode P'), 'SKILL.md must define Mode S and Mode P');
assert.ok(
  skill.includes('P0 / P1 / P2 / P3') && skill.includes('Secondary Contradictions'),
  'SKILL.md must define 4-tier attention allocation including P2 secondary contradictions'
);
assert.ok(
  skill.includes('Data Cleaning') && skill.includes('Conflict Ledger') && skill.includes('Deterministic Verification Rule'),
  'SKILL.md must enforce data cleaning, conflict detection, and deterministic verification'
);
assert.ok(
  skill.includes('R0 / R1 / R2') && skill.includes('Adversarial Pre-Mortem'),
  'SKILL.md must define R0/R1/R2 provenance and adversarial pre-mortem'
);
assert.ok(
  skill.includes('Human-Friendly Progressive Gate') &&
    skill.includes('30 秒人话导读') &&
    skill.includes('Auto-Fix Objective Errors') &&
    skill.includes('全按推荐') &&
    skill.includes('empty cached values') &&
    skill.includes('Mark Handoff Codes as Internal') &&
    skill.includes('Disqualified formulas'),
  'SKILL.md must enforce human-friendly progressive Step 2 gate, empty formula cache checks, handoff-tag translation reminder, and Cut/P3 disambiguation'
);
assert.ok(
  ref.includes('转译为自然业务用语') && ref.includes('已废除项'),
  'framework-audits.md templates must include handoff-tag translation reminder and Cut/P3 disambiguation'
);
assert.ok(skill.includes('Zero Aesthetic Interference'), 'SKILL.md must enforce Zero Aesthetic Interference');

// Templates & 4-tier alignment in framework-audits.md
assert.ok(ref.includes('Template A') && ref.includes('Template B'), 'framework-audits.md must provide Mode S and Mode P templates');
for (const marker of ['[P0', '[P1', '[P2', '[P3', 'Cut']) {
  assert.ok(ref.includes(marker), `framework-audits.md templates must include ${marker}`);
}

// Planning reference alignment
assert.ok(planning.includes('P0/P1/P2/P3') && planning.includes('R0/R1/R2'), 'planning.md must align with 4-tier attention and R0/R1/R2');

// Zero aesthetic / slide-layout leak checks across all docs
const forbiddenVisualTokens = [
  '60 / 25 / 15',
  'tufte-unigrid',
  '--ig-*',
  'Ghost Deck',
  '拟表达的关系或图表',
];
for (const [label, content] of [
  ['SKILL.md', skill],
  ['references/framework-audits.md', ref],
  ['references/planning.md', planning],
]) {
  for (const token of forbiddenVisualTokens) {
    assert.ok(!content.includes(token), `${label} must not contain visual/layout prescription "${token}"`);
  }
}
assert.ok(!ref.includes('<details>') && !planning.includes('<details>'), 'references must not prescribe HTML tags');

console.log('PASS brief-director skill verification');
