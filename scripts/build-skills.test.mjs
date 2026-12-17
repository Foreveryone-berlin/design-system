#!/usr/bin/env node
/* Frontmatter + build artifacts + CLI dry-run checks for consumer skills. */

import { spawnSync } from 'node:child_process';
import {
  cpSync, existsSync, lstatSync, readFileSync, readdirSync, readlinkSync, mkdirSync, mkdtempSync, rmSync,
  symlinkSync, writeFileSync,
} from 'node:fs';
import os from 'node:os';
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
// Scratch trees live outside the repository and are removed however the run ends.
const scratch = mkdtempSync(path.join(os.tmpdir(), 'fe-skills-test-'));
process.on('exit', () => rmSync(scratch, { recursive: true, force: true }));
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
const repoSkills = skills.filter((s) => s.data?.scope === 'repo');
const consumerSkills = skills.filter((s) => s.data && s.data.scope !== 'repo');
const REPO_ONLY = ['fe-component-authoring', 'fe-token-authoring', 'photo-curator'];
if (REPO_ONLY.every((name) => repoSkills.some((s) => s.dir === name))) ok('repo-only skills carry scope: repo');
else fail('repo-only skills carry scope: repo', `scoped: ${repoSkills.map((s) => s.dir).join(', ')}`);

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
const scoped = parseFrontmatter(fm(`metadata:
  foreveryone: ">=1.0.0"
  requires: ""
  docs: ""
  guide: "Resolve a token."
  scope: "global"`));
const scopeErrors = validateSkill({ dir: 'fe-core', ...scoped }, { version: pkg.version, skillNames });
if (scoped.data.scope === 'global' && scopeErrors.some((e) => e.includes('scope "global"'))) ok('unknown scope is rejected');
else fail('unknown scope is rejected', scopeErrors.join('; '));
const topScope = validateSkill({ dir: 'fe-core', ...parseFrontmatter(fm('scope: repo')) }, { version: pkg.version, skillNames });
if (topScope.some((e) => e.includes('"scope" belongs under metadata'))) ok('top-level scope is rejected');
else fail('top-level scope is rejected', topScope.join('; '));

const tmpOut = path.join(scratch, 'skills-test-out');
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
  const scopes = new Map(builtIndex.skills.map((skill) => [skill.name, skill.scope]));
  if (skills.every((skill) => scopes.get(skill.data.name) === (skill.data.scope ?? 'consumer'))) {
    ok('index carries each skill scope');
  } else fail('index carries each skill scope', JSON.stringify([...scopes.entries()]));
  const block = readFileSync(path.join(tmpOut, 'AGENTS.foreveryone.md'), 'utf8');
  const listedInBlock = (s) => block.includes('`' + s.dir + '`');
  if (!repoSkills.some(listedInBlock) && consumerSkills.every(listedInBlock)) {
    ok('AGENTS block lists consumer skills only');
  } else fail('AGENTS block lists consumer skills only', block);
  // Files fe-core and fe-components tell agents to read, shipped at the same paths.
  const assets = ['css/custom-properties.css', 'css/utilities.css',
    'prototype/public/illustrations/headline-underline.svg',
    ...readdirSync(path.join(repoRoot, 'spec/components')).filter((f) => f.endsWith('.md')).sort()
      .map((f) => `spec/components/${f}`)];
  const stale = assets.filter((rel) => !existsSync(path.join(tmpOut, rel)) ||
    !readFileSync(path.join(tmpOut, rel)).equals(readFileSync(path.join(repoRoot, rel))));
  if (!stale.length && JSON.stringify(builtIndex.assets) === JSON.stringify(assets)) ok('payload ships CSS and component contracts');
  else fail('payload ships CSS and component contracts', `missing or stale: ${stale.join(', ') || 'index.assets'}`);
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
  'dist/skills/css/custom-properties.css',
  'dist/skills/spec/components/README.md',
  '.agents/skills/css/utilities.css',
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

const cli = path.join(repoRoot, 'bin', 'fe-ds.mjs');
const run = (args, cwd) => spawnSync(process.execPath, [cli, 'skills', ...args], { cwd, encoding: 'utf8' });

// Flags: a value-taking flag without a value fails; a dry run says "would write".
const flagConsumer = mkdtempSync(path.join(scratch, 'flags-'));
for (const args of [['install', '--target'], ['install', '--target', '--dry-run'], ['install', '--dry-run', '--dir']]) {
  const result = run(args, flagConsumer);
  if (result.status !== 0 && result.stderr.includes('needs a value')) ok(`${args.join(' ')} fails`);
  else fail(`${args.join(' ')} fails`, `exit ${result.status}: ${result.stderr || result.stdout}`);
}
const dryRun = run(['install', '--dry-run', '--target', 'dir'], flagConsumer);
if (dryRun.status === 0 && dryRun.stdout.includes('would write') && dryRun.stdout.includes('would copy') &&
    readdirSync(flagConsumer).length === 0) {
  ok('fe-ds skills install --dry-run prints "would write" and writes nothing');
} else fail('fe-ds skills install --dry-run', dryRun.stderr || dryRun.stdout || `exit ${dryRun.status}`);

// Never install into the package itself: the committed .agents links would become copies.
const repoRootInstall = run(['install', '--dry-run'], repoRoot);
if (repoRootInstall.status !== 0 && repoRootInstall.stderr.includes('refusing to install into the design-system repository')) {
  ok('refuse an installation from the repository root');
} else fail('refuse an installation from the repository root', repoRootInstall.stderr || repoRootInstall.stdout);

// Exercise discovery and instruction preservation in a project with no tool folders.
const consumer = mkdtempSync(path.join(scratch, 'codex-consumer-'));
const agentsFile = path.join(consumer, 'AGENTS.md');
const existingGuidance = '# Consumer project\n\nKeep existing instructions.\n';
writeFileSync(agentsFile, existingGuidance);
const install = () => run(['install'], consumer);
// An older payload copied repo-only skills everywhere; reinstalling removes them.
const legacyRepoSkill = path.join(consumer, '.claude', 'skills', repoSkills[0]?.dir ?? 'photo-curator', 'SKILL.md');
mkdirSync(path.dirname(legacyRepoSkill), { recursive: true });
writeFileSync(legacyRepoSkill, 'old payload');
const firstInstall = install();
const claudeRoot = path.join(consumer, '.claude', 'skills');
const codexRoot = path.join(consumer, '.agents', 'skills');
if (firstInstall.status !== 0) fail('fresh Codex install', firstInstall.stderr);
else {
  if (consumerSkills.every((skill) => readFileSync(path.join(claudeRoot, skill.dir, 'SKILL.md'), 'utf8') === skill.text)) {
    ok('fresh install writes Claude Code discovery');
  } else fail('fresh install writes Claude Code discovery', 'missing or stale .claude/skills copy');
  if (repoSkills.every((skill) => !existsSync(path.join(claudeRoot, skill.dir)) && !existsSync(path.join(codexRoot, skill.dir)))) {
    ok('default install skips repo-only skills and removes old copies');
  } else fail('default install skips repo-only skills', 'a scope: repo skill was installed or left behind');
  if (!existsSync(path.join(consumer, '.cursor')) && !existsSync(path.join(consumer, 'fe-skills'))) {
    ok('fresh install skips Cursor and agents targets');
  } else fail('fresh install skips Cursor and agents targets', '.cursor or fe-skills written');
  if (readFileSync(agentsFile, 'utf8') === existingGuidance) ok('fresh install leaves AGENTS.md untouched');
  else fail('fresh install leaves AGENTS.md untouched', 'AGENTS.md changed');
  for (const skill of consumerSkills) {
    const rel = path.join(skill.dir, 'SKILL.md');
    if (readFileSync(path.join(codexRoot, rel), 'utf8') === skill.text) ok(`Codex discovery ${skill.dir}`);
    else fail(`Codex discovery ${skill.dir}`, 'source differs');
  }

  // Tool layouts match dist/skills: everything at the top level, nothing extra under _shared.
  const distEntries = readdirSync(path.join(repoRoot, 'dist', 'skills'))
    .filter((entry) => !repoSkills.some((skill) => skill.dir === entry)).sort();
  for (const [label, root] of [['Claude Code', claudeRoot], ['Codex', codexRoot]]) {
    const installed = readdirSync(root).filter((entry) => entry !== '.fe-ds-installed.json').sort();
    if (JSON.stringify(installed) === JSON.stringify(distEntries) && !existsSync(path.join(root, '_shared', 'tokens.json'))) {
      ok(`${label} layout matches dist/skills`);
    } else fail(`${label} layout matches dist/skills`, `got ${installed.join(', ')}; want ${distEntries.join(', ')}`);
    const installedIndex = JSON.parse(readFileSync(path.join(root, 'index.json'), 'utf8'));
    if (installedIndex.skills.every((skill) => existsSync(path.join(root, skill.path))) &&
        installedIndex.skills.length === consumerSkills.length) {
      ok(`${label} index.json lists only installed skills`);
    } else fail(`${label} index.json lists only installed skills`, installedIndex.skills.map((s) => s.name).join(', '));
  }

  // Every file path fe-core and fe-design-system name resolves in the installed payload,
  // or is a repository file the skill links on GitHub. A leading slash is a site URL path.
  const NAMED_PATH = /^[^/].*(\.(md|json|css|mjs|js|ttf|txt)|\/)$/;
  for (const name of ['fe-core', 'fe-design-system']) {
    const text = readFileSync(path.join(codexRoot, name, 'SKILL.md'), 'utf8');
    const named = new Set();
    for (const [, p] of text.matchAll(/`([^`\s]+)`/g)) named.add(p);
    for (const [, p] of text.matchAll(/\]\(([^)\s]+)\)/g)) if (!/^[a-z]+:/i.test(p)) named.add(p);
    const unresolved = [];
    for (const p of [...named].filter((p) => NAMED_PATH.test(p))) {
      const linked = p.match(/^\.\.\/([^/]+)\/SKILL\.md$/);
      if (linked && repoSkills.some((skill) => skill.dir === linked[1])) continue; // installed only on request
      const rel = p.replace(/^dist\/skills\//, '');
      const candidates = [path.join(codexRoot, rel), path.join(codexRoot, name, rel)];
      const resolves = (candidate) => {
        if (!candidate.includes('*')) return existsSync(candidate);
        const dir = path.dirname(candidate);
        const ext = path.extname(candidate);
        return existsSync(dir) && readdirSync(dir).some((file) => file.endsWith(ext));
      };
      if (candidates.some(resolves)) continue;
      if (existsSync(path.join(repoRoot, p)) && text.includes(`design-system/blob/main/${p}`)) continue;
      unresolved.push(p);
    }
    if (unresolved.length) fail(`${name} paths exist after install`, unresolved.join(', '));
    else ok(`${name} paths exist after install`);
  }

  const firstGuidance = readFileSync(agentsFile, 'utf8');
  const staleSkillFile = path.join(codexRoot, 'fe-core', 'removed-upstream.md');
  const staleSharedFile = path.join(codexRoot, '_shared', 'removed-upstream.md');
  const customSkillFile = path.join(codexRoot, 'consumer-skill', 'SKILL.md');
  const retiredSkillFile = path.join(codexRoot, 'fe-retired', 'SKILL.md');
  writeFileSync(staleSkillFile, 'obsolete');
  writeFileSync(staleSharedFile, 'obsolete');
  mkdirSync(path.dirname(customSkillFile), { recursive: true });
  writeFileSync(customSkillFile, '# Consumer skill\n');
  // A skill dropped from the index since the last install, recorded in the manifest.
  const manifestFile = path.join(codexRoot, '.fe-ds-installed.json');
  const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
  if (JSON.stringify(manifest.skills) === JSON.stringify(consumerSkills.map((s) => s.dir))) ok('manifest records installed skills');
  else fail('manifest records installed skills', JSON.stringify(manifest.skills));
  writeFileSync(manifestFile, JSON.stringify({ ...manifest, skills: [...manifest.skills, 'fe-retired'] }));
  mkdirSync(path.dirname(retiredSkillFile), { recursive: true });
  writeFileSync(retiredSkillFile, 'retired');
  const secondInstall = install();
  const secondGuidance = readFileSync(agentsFile, 'utf8');
  if (secondInstall.status === 0 && firstGuidance === secondGuidance &&
      secondGuidance === existingGuidance) {
    ok('repeat install preserves guidance without a managed block');
  } else fail('repeat install preserves guidance', secondInstall.stderr || 'guidance changed');
  if (!existsSync(staleSkillFile) && !existsSync(staleSharedFile) && existsSync(customSkillFile)) {
    ok('refresh removes obsolete packaged files and preserves consumer skills');
  } else fail('refresh prunes packaged files', 'stale files remain or consumer skill removed');
  if (!existsSync(path.dirname(retiredSkillFile))) ok('reinstall removes skills no longer in the index');
  else fail('reinstall removes skills no longer in the index', 'fe-retired remains');
}

const customInstall = run(['install', '--target', 'agents', '--dir', 'vendor/design-skills'], consumer);
const customGuidance = readFileSync(agentsFile, 'utf8');
if (customInstall.status === 0 && customGuidance.includes('`vendor/design-skills/`') &&
    customGuidance.startsWith(existingGuidance) &&
    customGuidance.split('<!-- foreveryone:skills:start -->').length === 2 &&
    existsSync(path.join(consumer, 'vendor/design-skills/fe-core/SKILL.md'))) {
  ok('custom directory matches the managed guidance');
} else fail('custom directory matches the managed guidance', customInstall.stderr);

// The refresh command written into a consumer AGENTS.md runs from that project.
const refresh = customGuidance.match(/Refresh with `([^`]+)`/)?.[1];
const refreshRun = refresh && spawnSync(`${refresh} --dry-run`, { cwd: consumer, encoding: 'utf8', shell: true });
if (refresh && !refresh.includes('path/to/') && refresh.includes('--dir vendor/design-skills') &&
    refreshRun.status === 0 && refreshRun.stdout.includes('vendor/design-skills/fe-core')) {
  ok('AGENTS.md refresh command works in the consumer');
} else fail('AGENTS.md refresh command works in the consumer', `${refresh}: ${refreshRun?.stderr ?? 'no command'}`);

const repoSkillInstall = run(['install', '--target', 'dir', '--dir', 'with-repo', '--include-repo-skills'], consumer);
if (repoSkillInstall.status === 0 &&
    skills.every((skill) => existsSync(path.join(consumer, 'with-repo', skill.dir, 'SKILL.md')))) {
  ok('--include-repo-skills installs repo-only skills');
} else fail('--include-repo-skills installs repo-only skills', repoSkillInstall.stderr);

mkdirSync(path.join(consumer, '.cursor'));
const sharedInstall = install();
if (sharedInstall.status === 0 && consumerSkills.every((skill) =>
  readFileSync(path.join(consumer, '.claude/skills', skill.dir, 'SKILL.md'), 'utf8') === skill.text
) && !existsSync(path.join(consumer, '.cursor/skills'))) {
  ok('default install skips Cursor even when .cursor exists');
} else fail('default install skips Cursor', sharedInstall.stderr || 'missing Claude copy or Cursor copy written');

const cursorInstall = run(['install', '--target', 'cursor'], consumer);
if (cursorInstall.status === 0 && existsSync(path.join(consumer, '.cursor/skills/fe-core/SKILL.md')) &&
    existsSync(path.join(consumer, '.cursor/skills/tokens.json'))) {
  ok('explicit Cursor layout remains supported');
} else fail('explicit Cursor layout', cursorInstall.stderr);

const isolatedPackage = path.join(consumer, 'isolated-package');
mkdirSync(path.join(isolatedPackage, 'bin'), { recursive: true });
cpSync(cli, path.join(isolatedPackage, 'bin/fe-ds.mjs'));
cpSync(path.join(repoRoot, 'dist/skills'), path.join(isolatedPackage, 'dist/skills'), { recursive: true });
const isolatedCli = path.join(isolatedPackage, 'bin/fe-ds.mjs');
const overlapInstall = spawnSync(process.execPath, [isolatedCli, 'skills', 'install', '--target', 'dir', '--dir', path.join(isolatedPackage, 'dist/skills')], {
  cwd: consumer, encoding: 'utf8',
});
if (overlapInstall.status !== 0 && overlapInstall.stderr.includes('overlaps the packaged skills') &&
    existsSync(path.join(isolatedPackage, 'dist/skills/fe-core/SKILL.md'))) {
  ok('refuse an installation over the packaged source');
} else fail('refuse an installation over the packaged source', overlapInstall.stderr);

// Reached through a junction or symlink, the package root is still the package root.
const packageLink = path.join(scratch, 'package-link');
symlinkSync(isolatedPackage, packageLink, 'junction');
const linkedRootInstall = spawnSync(process.execPath, [isolatedCli, 'skills', 'install'], { cwd: packageLink, encoding: 'utf8' });
if (linkedRootInstall.status !== 0 && linkedRootInstall.stderr.includes('refusing to install') &&
    !existsSync(path.join(isolatedPackage, '.claude'))) {
  ok('refuse an installation from a linked package root');
} else fail('refuse an installation from a linked package root', linkedRootInstall.stderr || linkedRootInstall.stdout);

const dryConsumer = path.join(consumer, 'dry-run');
mkdirSync(dryConsumer);
const grokConsumer = path.join(dryConsumer, 'grok');
mkdirSync(grokConsumer);
const grokInstall = run(['install', '--target', 'grok'], grokConsumer);
if (grokInstall.status === 0 && consumerSkills.every((skill) =>
  readFileSync(path.join(grokConsumer, '.agents/skills', skill.dir, 'SKILL.md'), 'utf8') === skill.text
) && !existsSync(path.join(grokConsumer, '.claude')) && !existsSync(path.join(grokConsumer, '.cursor'))) {
  ok('Grok Build installs only the shared skill layout');
} else fail('Grok Build layout', grokInstall.stderr);

const codexDryRun = run(['install', '--dry-run'], dryConsumer);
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
