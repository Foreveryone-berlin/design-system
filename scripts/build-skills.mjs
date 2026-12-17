/* Builds the committed agent-skill payload.
 *
 *   skills/**                 → dist/skills/**
 *   skills + _shared          → dist/skills/index.json
 *   _shared/conventions.md    → dist/skills/AGENTS.foreveryone.md
 *   spec/tokens.json          → dist/skills/tokens.json
 *   spec/brand-palette.json   → dist/skills/brand-palette.json
 *   css/custom-properties.css, css/utilities.css, spec/components/*.md
 *                             → dist/skills/ at the same relative paths
 *   dist/skills/              → .claude/skills/
 *
 * .agents/skills/ holds committed per-entry links into .claude/skills/, so the
 * build never rewrites it.
 *
 * Run with: `npm run skills:build`, or `--out <dir>` to build somewhere else.
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  readSkills,
  readShared,
  skillsRoot,
  sharedDirName,
  repoRoot,
  validateSkill,
} from './lib/skills.mjs';

const outFlag = process.argv.indexOf('--out');
const outArg = outFlag === -1 ? null : process.argv[outFlag + 1];
if (outFlag !== -1 && (!outArg || outArg.startsWith('--'))) {
  console.error('[skills] --out needs a directory');
  process.exit(1);
}
const outDir =
  outFlag === -1 ? path.join(repoRoot, 'dist', 'skills') : path.resolve(repoRoot, outArg);
// outDir is wiped with rm -rf below: never let it be the repo or a parent of it.
const relToOut = path.relative(outDir, repoRoot);
if (!relToOut || (!relToOut.startsWith('..') && !path.isAbsolute(relToOut))) {
  console.error(`[skills] refusing --out ${outDir}: it contains the repository`);
  process.exit(1);
}
const syncPublic = outFlag === -1 && !process.argv.includes('--no-sync');
// Agents fetch from GitHub; the prototype site is closed to AI crawlers.
const homepage = 'https://github.com/Foreveryone-berlin/design-system';
const rawBase = 'https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills';
// Written into consumer AGENTS.md; bin/fe-ds.mjs replaces it with the real clone path.
const REFRESH_PLACEHOLDER = 'node path/to/design-system/bin/fe-ds.mjs skills install --target agents';

// Repo files the skills name relative to the payload root (fe-core, fe-components).
async function payloadAssets() {
  const components = (await readdir(path.join(repoRoot, 'spec', 'components')))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => `spec/components/${file}`);
  return ['css/custom-properties.css', 'css/utilities.css',
    'prototype/public/illustrations/headline-underline.svg', ...components];
}

function buildIndex(skills, shared, version, assets) {
  return {
    name: 'foreveryone-design-system',
    version,
    docs: homepage,
    tokens: 'tokens.json',
    brandPalette: 'brand-palette.json',
    agentsBlock: 'AGENTS.foreveryone.md',
    shared: shared.map((s) => `${sharedDirName}/${s.file}`),
    assets,
    skills: skills.map((skill) => ({
      name: skill.data.name,
      description: skill.data.description,
      path: `${skill.dir}/SKILL.md`,
      foreveryone: skill.data.foreveryone,
      requires: skill.data.requires,
      docs: skill.data.docs ?? [],
      guide: skill.data.guide,
      scope: skill.data.scope ?? 'consumer',
      files: skill.files,
    })),
  };
}

function buildAgentsBlock(shared, skills) {
  const conventions = shared.find((s) => s.file === 'conventions.md');
  if (!conventions) throw new Error('skills/_shared/conventions.md is required');

  const match = conventions.text.match(
    /<!--\s*agents:start\s*-->([\s\S]*?)<!--\s*agents:end\s*-->/
  );
  if (!match) throw new Error('conventions.md is missing its agents:start / agents:end markers');

  const lines = [match[1].trim(), '', '### Skills'];
  for (const skill of skills.filter((s) => s.data.scope !== 'repo')) {
    lines.push(`- \`${skill.data.name}\`: ${skill.data.description}`);
  }
  lines.push('', 'Local copies of these skills are in `fe-skills/`.');
  lines.push(
    `Published copies: <${rawBase}/index.json>. Refresh with \`${REFRESH_PLACEHOLDER}\`.`
  );

  return `${lines.join('\n')}\n`;
}

const pkg = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));
const skills = readSkills();
const shared = readShared();

const missing = skills.filter((s) => s.error);
if (missing.length) {
  console.error(`[skills] ${missing.map((s) => `${s.dir}: ${s.error}`).join(', ')}`);
  process.exit(1);
}

const skillNames = new Set(skills.map((s) => s.data.name));
const errors = skills.flatMap((s) => validateSkill(s, { version: pkg.version, skillNames }));
if (errors.length) {
  for (const err of errors) console.error(`[skills] ${err}`);
  process.exit(1);
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const skill of skills) {
  await cp(skill.path, path.join(outDir, skill.dir), { recursive: true });
}
await cp(path.join(skillsRoot, sharedDirName), path.join(outDir, sharedDirName), {
  recursive: true,
});

await cp(path.join(repoRoot, 'spec', 'tokens.json'), path.join(outDir, 'tokens.json'));
await cp(
  path.join(repoRoot, 'spec', 'brand-palette.json'),
  path.join(outDir, 'brand-palette.json')
);

const assets = await payloadAssets();
for (const asset of assets) {
  await mkdir(path.dirname(path.join(outDir, asset)), { recursive: true });
  await cp(path.join(repoRoot, asset), path.join(outDir, asset));
}

const index = buildIndex(skills, shared, pkg.version, assets);
await writeFile(path.join(outDir, 'index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8');

await writeFile(
  path.join(outDir, 'AGENTS.foreveryone.md'),
  buildAgentsBlock(shared, skills),
  'utf8'
);

if (syncPublic) {
  const discoveryDir = path.join(repoRoot, '.claude', 'skills');
  await rm(discoveryDir, { recursive: true, force: true });
  await mkdir(path.dirname(discoveryDir), { recursive: true });
  await cp(outDir, discoveryDir, { recursive: true });
}

console.log(
  `[skills] OK - ${skills.length} skills to ${path.relative(repoRoot, outDir)}${
    syncPublic ? ' (+ Claude Code, Codex, Grok Build, Cursor discovery)' : ''
  }`
);
