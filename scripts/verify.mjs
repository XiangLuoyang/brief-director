import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillPath = resolve(root, 'SKILL.md');
const refPath = resolve(root, 'references/framework-audits.md');

assert.ok(existsSync(skillPath), 'SKILL.md must exist');
assert.ok(existsSync(refPath), 'references/framework-audits.md must exist');

const skill = readFileSync(skillPath, 'utf8');
const ref = readFileSync(refPath, 'utf8');
const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(skill);
assert.ok(fmMatch, 'SKILL.md must start with valid YAML frontmatter');
assert.match(fmMatch[1], /^name:\s*brief-director\s*$/m, 'name must be brief-director');
assert.match(fmMatch[1], /^description:\s*\S[^\r\n]*$/m, 'description must be non-empty');
assert.ok(skill.includes('references/framework-audits.md'), 'SKILL.md must reference framework-audits.md');
assert.ok(skill.includes('P0 / P1 / P2') && skill.includes('Zero Aesthetic Interference'), 'SKILL.md must enforce priority tiers without aesthetic interference');
assert.ok(!skill.includes('60 / 25 / 15') && !skill.includes('tufte-unigrid') && !skill.includes('--ig-*'), 'SKILL.md must not prescribe aesthetic ratios, themes, or CSS tokens');
assert.ok(!ref.includes('tufte-unigrid') && !ref.includes('--ig-*') && !ref.includes('<details>'), 'framework-audits.md must not prescribe themes, CSS tokens, or HTML tags');
assert.ok(skill.includes('Mode S') && skill.includes('Mode P'), 'SKILL.md must define Mode S and Mode P');
assert.ok(ref.includes('Template A') && ref.includes('Template B'), 'framework-audits.md must provide Mode S and Mode P templates');

console.log('PASS brief-director skill verification');
