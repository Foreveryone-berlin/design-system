#!/usr/bin/env node
/* Frontmatter + build artifacts + CLI dry-run checks for consumer skills. */

import { spawnSync } from 'node:child_process';
import {
  cpSync, existsSync, lstatSync, readFileSync, readdirSync, readlinkSync, mkdirSync, mkdtempSync, writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FRONTMATTER_SCHEMA,
  parseFrontmatter,
  readSkills,
  repoRoot,
  validateSkill,
} from './lib/skills.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
let failures = 0;
let passed = 0;

function ok(name) {
  passed += 1;
  console.log(`  ok ${name}`);
}

function fail(name, detail) {
  failures += 1;
  console.error(`  FAIL ${name}\n      ${detail}`);
}

console.log('build-skills');

const pkg = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
const skills = readSkills();
const skillNames = new Set(skills.map((s) => s.data?.name).filter(Boolean));

for (const skill of skills) {
  if (skill.error) {
    fail(`${skill.dir} loads`, skill.error);
    continue;
  }
  ok(`${skill.dir} loads`);

  for (const key of Object.keys(FRONTMATTER_SCHEMA)) {
    if (skill.data[key] === undefined) fail(`${skill.dir} has ${key}`, 'missing');
    else ok(`${skill.dir} has ${key}`);
  }

  const errors = validateSkill(skill, { version: pkg.version, skillNames });
  if (errors.length) fail(`${skill.dir} validates`, errors.join('; '));
  else ok(`${skill.dir} validates`);
}

// Spec frontmatter: metadata keys are hoisted; top-level copies are rejected.
const fm = (lines) => `---
name: fe-core
description: Use for tests.
${lines}
---
# T
`;
const hoisted = parseFrontmatter(fm(`metadata:
  foreveryone: ">=1.0.0"
  requires: "a, b"
  docs: ""
  guide: "Resolve a token."`));
if (hoisted.data.foreveryone === '>=1.0.0' && hoisted.data.requires.join() === 'a,b' &&
    hoisted.data.docs.length === 0 && hoisted.data.guide === 'Resolve a token.' &&
    hoisted.topKeys.join() === 'name,description,metadata') {
  ok('metadata block hoists keys and splits lists');
} else fail('metadata block hoists keys and splits lists', JSON.stringify(hoisted.data));
const legacy = parseFrontmatter(fm("requires: [fe-core]"));
const legacyErrors = validateSkill({ dir: 'fe-core', ...legacy }, { version: pkg.version, skillNames });
if (legacyErrors.some((e) => e.includes('"requires" belongs under metadata'))) {
  ok('top-level metadata keys are rejected');
} else fail('top-level metadata keys are rejected', legacyErrors.join('; '));

const tmpOut = path.join(repoRoot, '.tmp', 'skills-test-out');
const build = spawnSync(process.execPath, [path.join(here, 'build-skills.mjs'), '--out', tmpOut], {
  cwd: repoRoot,
  encoding: 'utf8',
});
if (build.status !== 0) {
  fail('skills:build --out', build.stderr || build.stdout || `exit ${build.status}`);
} else {
  ok('skills:build --out');
  const builtIndex = JSON.parse(readFileSync(path.join(tmpOut, 'index.json'), 'utf8'));
  const guides = new Map(builtIndex.skills.map((skill) => [skill.name, skill.guide]));
  if (skills.every((skill) => guides.get(skill.data.name) === skill.data.guide && skill.data.guide)) {
    ok('index carries each skill guide');
  } else fail('index carries each skill guide', JSON.stringify([...guides.entries()]));
}

for (const file of ['index.json', 'AGENTS.foreveryone.md', 'tokens.json', 'brand-palette.json', 'fe-core/SKILL.md']) {
  const full = path.join(tmpOut, file);
  if (existsSync(full)) ok(`artifact ${file}`);
  else fail(`artifact ${file}`, 'missing');
}

const committed = [
  '.agents/skills/index.json',
  '.agents/skills/fe-core/SKILL.md',
  '.agents/skills/_shared/conventions.md',
  '.agents/skills/tokens.json',
  'dist/skills/index.json',
  'dist/skills/AGENTS.foreveryone.md',
  'dist/skills/tokens.json',
  'dist/skills/brand-palette.json',
];
for (const rel of committed) {
  if (existsSync(path.join(repoRoot, rel))) ok(`committed ${rel}`);
  else fail(`committed ${rel}`, 'missing: run npm run skills:build');
}

// .agents/skills holds one committed link per .claude/skills entry, never copies.
const agentsRoot = path.join(repoRoot, '.agents', 'skills');
for (const entry of readdirSync(path.join(repoRoot, '.claude', 'skills')).sort()) {
  const link = path.join(agentsRoot, entry);
  const expected = `../../.claude/skills/${entry}`;
  let target = null;
  try {
    if (lstatSync(link).isSymbolicLink()) target = readlinkSync(link).replace(/\\/g, '/');
  } catch {}
  if (target === expected) ok(`.agents link ${entry}`);
  else fail(`.agents link ${entry}`, `expected a symlink to ${expected}, got ${target ?? 'none'}`);
}

for (const skill of skills) {
  for (const file of skill.files) {
    const rel = path.join(skill.dir, file);
    const source = readFileSync(path.join(skill.path, file));
    for (const parent of ['.claude', '.agents']) {
      const mirror = path.join(repoRoot, parent, 'skills', rel);
      if (existsSync(mirror) && source.equals(readFileSync(mirror))) ok(`${parent} mirror ${rel}`);
      else fail(`${parent} mirror ${rel}`, 'missing or stale; run npm run skills:build');
    }
  }
}

const dryRun = spawnSync(
  process.execPath,
  [path.join(repoRoot, 'bin', 'fe-ds.mjs'), 'skills', 'install', '--dry-run', '--target', 'dir'],
  { cwd: repoRoot, encoding: 'utf8' }
);
if (dryRun.status !== 0) {
  fail('fe-ds skills install --dry-run', dryRun.stderr || dryRun.stdout || `exit ${dryRun.status}`);
} else {
  ok('fe-ds skills install --dry-run');
}

// Exercise discovery and instruction preservation in a project with no tool folders.
const consumer = mkdtempSync(path.join(repoRoot, '.tmp', 'codex-consumer-'));
const agentsFile = path.join(consumer, 'AGENTS.md');
const existingGuidance = '# Consumer project\n\nKeep existing instructions.\n';
writeFileSync(agentsFile, existingGuidance);
const cli = path.join(repoRoot, 'bin', 'fe-ds.mjs');
const install = () => spawnSync(process.execPath, [cli, 'skills', 'install'], {
  cwd: consumer, encoding: 'utf8',
});
const firstInstall = install();
if (firstInstall.status !== 0) fail('fresh Codex install', firstInstall.stderr);
else {
  const claudeRoot = path.join(consumer, '.claude', 'skills');
  if (skills.every((skill) => readFileSync(path.join(claudeRoot, skill.dir, 'SKILL.md'), 'utf8') === skill.text)) {
    ok('fresh install writes Claude Code discovery');
  } else fail('fresh install writes Claude Code discovery', 'missing or stale .claude/skills copy');
  if (!existsSync(path.join(consumer, '.cursor')) && !existsSync(path.join(consumer, 'fe-skills'))) {
    ok('fresh install skips Cursor and agents targets');
  } else fail('fresh install skips Cursor and agents targets', '.cursor or fe-skills written');
  if (readFileSync(agentsFile, 'utf8') === existingGuidance) ok('fresh install leaves AGENTS.md untouched');
  else fail('fresh install leaves AGENTS.md untouched', 'AGENTS.md changed');
  const codexRoot = path.join(consumer, '.agents', 'skills');
  for (const skill of skills) {
    const rel = path.join(skill.dir, 'SKILL.md');
    if (readFileSync(path.join(codexRoot, rel), 'utf8') === skill.text) ok(`Codex discovery ${skill.dir}`);
    else fail(`Codex discovery ${skill.dir}`, 'source differs');
  }
  for (const rel of ['_shared/conventions.md', '_shared/tokens.json', '_shared/brand-palette.json']) {
    if (existsSync(path.join(codexRoot, rel))) ok(`Codex dependency ${rel}`);
    else fail(`Codex dependency ${rel}`, 'missing');
  }
  const firstGuidance = readFileSync(agentsFile, 'utf8');
  const staleSkillFile = path.join(codexRoot, 'fe-core', 'removed-upstream.md');
  const staleSharedFile = path.join(codexRoot, '_shared', 'removed-upstream.md');
  const customSkillFile = path.join(codexRoot, 'consumer-skill', 'SKILL.md');
  writeFileSync(staleSkillFile, 'obsolete');
  writeFileSync(staleSharedFile, 'obsolete');
  mkdirSync(path.dirname(customSkillFile), { recursive: true });
  writeFileSync(customSkillFile, '# Consumer skill\n');
  const secondInstall = install();
  const secondGuidance = readFileSync(agentsFile, 'utf8');
  if (secondInstall.status === 0 && firstGuidance === secondGuidance &&
      secondGuidance === existingGuidance) {
    ok('repeat install preserves guidance without a managed block');
  } else fail('repeat install preserves guidance', secondInstall.stderr || 'guidance changed');
  if (!existsSync(staleSkillFile) && !existsSync(staleSharedFile) && existsSync(customSkillFile)) {
    ok('refresh removes obsolete packaged files and preserves consumer skills');
  } else fail('refresh prunes packaged files', 'stale files remain or consumer skill removed');
}

const customInstall = spawnSync(process.execPath, [cli, 'skills', 'install', '--target', 'agents', '--dir', 'vendor/design-skills'], {
  cwd: consumer, encoding: 'utf8',
});
const customGuidance = readFileSync(agentsFile, 'utf8');
if (customInstall.status === 0 && customGuidance.includes('`vendor/design-skills/`') &&
    customGuidance.startsWith(existingGuidance) &&
    customGuidance.split('<!-- foreveryone:skills:start -->').length === 2 &&
    existsSync(path.join(consumer, 'vendor/design-skills/fe-core/SKILL.md'))) {
  ok('custom directory matches the managed guidance');
} else fail('custom directory matches the managed guidance', customInstall.stderr);

mkdirSync(path.join(consumer, '.cursor'));
const sharedInstall = install();
if (sharedInstall.status === 0 && skills.every((skill) =>
  readFileSync(path.join(consumer, '.claude/skills', skill.dir, 'SKILL.md'), 'utf8') === skill.text
) && !existsSync(path.join(consumer, '.cursor/skills'))) {
  ok('default install skips Cursor even when .cursor exists');
} else fail('default install skips Cursor', sharedInstall.stderr || 'missing Claude copy or Cursor copy written');

const cursorInstall = spawnSync(process.execPath, [cli, 'skills', 'install', '--target', 'cursor'], {
  cwd: consumer, encoding: 'utf8',
});
if (cursorInstall.status === 0 && existsSync(path.join(consumer, '.cursor/skills/fe-core/SKILL.md'))) {
  ok('explicit Cursor layout remains supported');
} else fail('explicit Cursor layout', cursorInstall.stderr);

const isolatedPackage = path.join(consumer, 'isolated-package');
mkdirSync(path.join(isolatedPackage, 'bin'), { recursive: true });
cpSync(cli, path.join(isolatedPackage, 'bin/fe-ds.mjs'));
cpSync(path.join(repoRoot, 'dist/skills'), path.join(isolatedPackage, 'dist/skills'), { recursive: true });
const overlapInstall = spawnSync(process.execPath, [path.join(isolatedPackage, 'bin/fe-ds.mjs'), 'skills', 'install', '--target', 'dir', '--dir', path.join(isolatedPackage, 'dist/skills')], {
  cwd: consumer, encoding: 'utf8',
});
if (overlapInstall.status !== 0 && overlapInstall.stderr.includes('overlaps the packaged skills') &&
    existsSync(path.join(isolatedPackage, 'dist/skills/fe-core/SKILL.md'))) {
  ok('refuse an installation over the packaged source');
} else fail('refuse an installation over the packaged source', overlapInstall.stderr);

const dryConsumer = path.join(consumer, 'dry-run');
mkdirSync(dryConsumer);
const grokConsumer = path.join(dryConsumer, 'grok');
mkdirSync(grokConsumer);
const grokInstall = spawnSync(process.execPath, [cli, 'skills', 'install', '--target', 'grok'], {
  cwd: grokConsumer, encoding: 'utf8',
});
if (grokInstall.status === 0 && skills.every((skill) =>
  readFileSync(path.join(grokConsumer, '.agents/skills', skill.dir, 'SKILL.md'), 'utf8') === skill.text
) && !existsSync(path.join(grokConsumer, '.claude')) && !existsSync(path.join(grokConsumer, '.cursor'))) {
  ok('Grok Build installs only the shared skill layout');
} else fail('Grok Build layout', grokInstall.stderr);

const codexDryRun = spawnSync(process.execPath, [cli, 'skills', 'install', '--dry-run'], {
  cwd: dryConsumer, encoding: 'utf8',
});
if (codexDryRun.status === 0 && codexDryRun.stdout.includes('.agents/skills/fe-core') &&
    codexDryRun.stdout.includes('.claude/skills/fe-core') &&
    !existsSync(path.join(dryConsumer, '.agents')) && !existsSync(path.join(dryConsumer, '.claude')) &&
    !existsSync(path.join(dryConsumer, 'AGENTS.md'))) {
  ok('default dry run previews Claude Code and Codex without writes');
} else fail('default dry run previews Claude Code and Codex without writes', codexDryRun.stderr || codexDryRun.stdout);

// Hand-kept skill lists must name every skill directory.
const listed = {
  'llms.txt': readFileSync(path.join(repoRoot, 'llms.txt'), 'utf8'),
  'docs/agent-skills.md': readFileSync(path.join(repoRoot, 'docs/agent-skills.md'), 'utf8'),
  'docs/AGENTS.md': readFileSync(path.join(repoRoot, 'docs/AGENTS.md'), 'utf8'),
  'fe-design-system routing table': readFileSync(path.join(repoRoot, 'skills/fe-design-system/SKILL.md'), 'utf8'),
  'prototype SKILL_ORDER': readFileSync(path.join(repoRoot, 'prototype/app/agent-skills/page.tsx'), 'utf8'),
  'prototype search index': readFileSync(path.join(repoRoot, 'prototype/app/_components/search-index.ts'), 'utf8'),
};
for (const [where, text] of Object.entries(listed)) {
  const missingSkills = [...skillNames].filter((n) => n !== 'fe-design-system' && !text.includes(n));
  if (missingSkills.length) fail(`${where} lists every skill`, `missing ${missingSkills.join(', ')}`);
  else ok(`${where} lists every skill`);
}
const siteCopy = readFileSync(path.join(repoRoot, 'prototype/content/site-copy.ts'), 'utf8');
if (siteCopy.includes(`{ label: "Agent skills", value: "${skillNames.size}"`)) ok('site-copy skill count matches skills/');
else fail('site-copy skill count matches skills/', `expected ${skillNames.size}`);

console.log(`\n${passed} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
