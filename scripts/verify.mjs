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
const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(skill);
assert.ok(fmMatch, 'SKILL.md must start with valid YAML frontmatter');
assert.match(fmMatch[1], /^name:\s*brief-director\s*$/m, 'name must be brief-director');
assert.match(fmMatch[1], /^description:\s*\S[^\r\n]*$/m, 'description must be non-empty');
assert.ok(skill.includes('references/framework-audits.md'), 'SKILL.md must reference framework-audits.md');
assert.ok(skill.includes('60 / 25 / 15') || skill.includes('60/25/15'), 'SKILL.md must specify 60/25/15 weight choreography');

console.log('PASS brief-director skill verification');
