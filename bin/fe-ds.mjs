#!/usr/bin/env node
/* ForEveryone design system command line.
 *
 * Copy the consumer agent skills into the current project. Zero dependencies,
 * no network, no postinstall hook.
 *
 *   node bin/fe-ds.mjs skills list
 *   node bin/fe-ds.mjs skills install [--target claude,codex,grok,cursor,agents,dir] [--dir <path>]
 *   node bin/fe-ds.mjs skills path
 */
import { cp, mkdir, readFile, rm, writeFile, access, realpath } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(here, '..');
const skillsDir = path.join(packageRoot, 'dist', 'skills');

const START = '<!-- foreveryone:skills:start -->';
const END = '<!-- foreveryone:skills:end -->';
const LOCAL_DIR = 'fe-skills';
const MANIFEST = '.fe-ds-installed.json';
// Written by scripts/build-skills.mjs into the AGENTS.md block; replaced with the real command.
const REFRESH_PLACEHOLDER = 'node path/to/design-system/bin/fe-ds.mjs skills install --target agents';

const TOOL_TARGETS = {
  claude: { parent: '.claude', label: '.claude/skills' },
  cursor: { parent: '.cursor', label: '.cursor/skills' },
  codex: { parent: '.agents', label: '.agents/skills' },
};

const KNOWN_TARGETS = [...Object.keys(TOOL_TARGETS), 'grok', 'agents', 'dir'];

const USAGE = `fe-ds - agent skills for the ForEveryone Berlin design system

Usage
  node bin/fe-ds.mjs skills list
  node bin/fe-ds.mjs skills install [options]
  node bin/fe-ds.mjs skills path

Install options
  --target <list>         Comma separated: claude, codex, grok, cursor, agents, dir.
                          Default: claude and codex. grok shares .agents/skills
                          with codex. cursor writes .cursor/skills.
  --dir <path>            Where the "dir" and "agents" targets copy the skills.
                          Default: ./${LOCAL_DIR}
  --include-repo-skills   Also install skills scoped to the design-system repo.
  --dry-run               Print what would be written and exit without writing.

Other
  --help, -h        This text
  --version, -v     Package version
`;

function parseArgs(argv) {
  const options = { targets: null, dir: null, dryRun: false, includeRepo: false };
  const positional = [];
  // A flag that takes a value never swallows the next flag; a missing value fails.
  const value = (flag, next) => {
    if (next === undefined || next === '' || next.startsWith('-')) {
      options.missingValue ??= flag;
      return null;
    }
    return next;
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--target') {
      const list = value(arg, argv[i + 1]);
      if (list === null) continue;
      i += 1;
      options.targets = list.split(',').map((t) => t.trim()).filter(Boolean);
      if (!options.targets.length) options.missingValue ??= arg;
    } else if (arg === '--dir') {
      const dir = value(arg, argv[i + 1]);
      if (dir === null) continue;
      i += 1;
      options.dir = dir;
    } else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--include-repo-skills') options.includeRepo = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--version' || arg === '-v') options.version = true;
    else if (arg.startsWith('-')) options.unknown = arg;
    else positional.push(arg);
  }

  return { options, positional };
}

async function exists(target) {
  try {
    await access(target, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

/** Real path of `target`, resolving symlinks and junctions in its nearest existing ancestor. */
async function realPathOf(target) {
  let current = path.resolve(target);
  const rest = [];
  for (;;) {
    try {
      return path.join(await realpath(current), ...rest);
    } catch {
      const parent = path.dirname(current);
      if (parent === current) return path.resolve(target);
      rest.unshift(path.basename(current));
      current = parent;
    }
  }
}

function normalize(p) {
  return process.platform === 'win32' ? p.toLowerCase() : p;
}

function contains(parent, child) {
  const relative = path.relative(normalize(parent), normalize(child));
  return relative === '' || (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative));
}

async function readIndex() {
  try {
    return JSON.parse(await readFile(path.join(skillsDir, 'index.json'), 'utf8'));
  } catch {
    fail(
      `no skills found in ${skillsDir}.\nRun "npm run skills:build" in a clone of the design-system repo.`
    );
  }
}

function fail(message, code = 1) {
  console.error(`fe-ds: ${message}`);
  process.exit(code);
}

function display(file) {
  return path.relative(process.cwd(), file).split(path.sep).join('/');
}

function mergeAgentsBlock(existing, body) {
  const block = `${START}\n${body.trimEnd()}\n${END}\n`;
  if (!existing) return block;

  const start = existing.indexOf(START);
  const end = existing.indexOf(END);
  if (start !== -1 && end !== -1 && end > start) {
    return existing.slice(0, start) + block.trimEnd() + existing.slice(end + END.length);
  }

  const separator = existing.endsWith('\n') ? '\n' : '\n\n';
  return `${existing}${separator}${block}`;
}

async function writeFileIfNeeded(file, content, { dryRun }, written) {
  const current = (await exists(file)) ? await readFile(file, 'utf8') : null;
  if (current === content) {
    written.push(`unchanged  ${display(file)}`);
    return;
  }
  const created = current === null;
  const verb = dryRun ? (created ? 'would write' : 'would update') : (created ? 'wrote' : 'updated');
  written.push(`${verb.padEnd(10)} ${display(file)}`);
  if (dryRun) return;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

async function copyTree(from, to, { dryRun }, written) {
  const source = await realPathOf(from);
  const destination = await realPathOf(to);
  if (contains(source, destination) || contains(destination, source)) {
    fail(`install destination overlaps the packaged skills: ${destination}`);
  }
  await access(source, constants.R_OK);
  written.push(`${dryRun ? 'would copy' : 'copied    '} ${display(to)}`);
  if (dryRun) return;
  await mkdir(path.dirname(to), { recursive: true });
  // Replace, not merge: files renamed or removed upstream must not linger.
  await rm(to, { recursive: true, force: true });
  await cp(from, to, { recursive: true, force: true });
}

/** Top-level payload entries next to the skills, matching dist/skills. */
function payloadEntries(index) {
  const assetRoots = (index.assets ?? []).map((asset) => asset.split('/')[0]);
  return [...new Set(['_shared', index.tokens, index.brandPalette, index.agentsBlock, ...assetRoots])];
}

async function readManifest(root) {
  try {
    const data = JSON.parse(await readFile(path.join(root, MANIFEST), 'utf8'));
    return Array.isArray(data.skills) ? data.skills : [];
  } catch {
    return [];
  }
}

async function installPayload(index, selected, root, options, written) {
  const names = selected.map((skill) => skill.name);
  // Skills this installer owns but should no longer be here: earlier installs, or
  // repo-scoped skills from older payloads that copied them everywhere.
  const owned = new Set([...(await readManifest(root)), ...index.skills.map((skill) => skill.name)]);
  for (const name of owned) {
    if (names.includes(name) || !/^[a-z][a-z0-9-]*$/.test(name)) continue;
    const stale = path.join(root, name);
    if (!(await exists(stale))) continue;
    written.push(`${options.dryRun ? 'would remove' : 'removed   '} ${display(stale)}`);
    if (!options.dryRun) await rm(stale, { recursive: true, force: true });
  }

  for (const skill of selected) {
    await copyTree(path.join(skillsDir, skill.name), path.join(root, skill.name), options, written);
  }
  for (const entry of payloadEntries(index)) {
    await copyTree(path.join(skillsDir, entry), path.join(root, entry), options, written);
  }
  await writeFileIfNeeded(
    path.join(root, 'index.json'),
    `${JSON.stringify({ ...index, skills: selected }, null, 2)}\n`,
    options,
    written
  );
  await writeFileIfNeeded(
    path.join(root, MANIFEST),
    `${JSON.stringify({ name: index.name, version: index.version, skills: names }, null, 2)}\n`,
    options,
    written
  );
}

function shellPath(p) {
  const posix = p.split(path.sep).join('/');
  return /\s/.test(posix) ? `"${posix}"` : posix;
}

function refreshCommand(cwd, localDir, options) {
  const relPackage = path.relative(cwd, packageRoot) || '.';
  const parts = [`node ${shellPath(path.join(relPackage, 'bin', 'fe-ds.mjs'))} skills install --target agents`];
  const relDir = path.relative(cwd, localDir);
  if (relDir !== LOCAL_DIR) parts.push(`--dir ${shellPath(relDir || '.')}`);
  if (options.includeRepo) parts.push('--include-repo-skills');
  return parts.join(' ');
}

async function listSkills() {
  const index = await readIndex();
  console.log(`foreveryone-design-system ${index.version} - ${index.skills.length} skills\n`);
  for (const skill of index.skills) {
    console.log(`  ${skill.name}${skill.scope === 'repo' ? ' (design-system repo only)' : ''}`);
    console.log(`    ${skill.description}`);
    if (skill.requires?.length) console.log(`    requires: ${skill.requires.join(', ')}`);
  }
  console.log(`\nInstall with: node ${shellPath(path.relative(process.cwd(), path.join(packageRoot, 'bin', 'fe-ds.mjs')))} skills install`);
}

async function installSkills(options) {
  const index = await readIndex();
  const cwd = process.cwd();

  // This repository's .claude/skills and .agents/skills are build output and
  // committed links; an install here would replace the links with copies.
  if (normalize(await realPathOf(cwd)) === normalize(await realPathOf(packageRoot))) {
    fail('refusing to install into the design-system repository itself; run "npm run skills:build" there instead');
  }

  const localDir = path.resolve(cwd, options.dir ?? LOCAL_DIR);
  const requested = options.targets ?? ['claude', 'codex'];
  const targets = [...new Set(requested.map((name) => name === 'grok' ? 'codex' : name))];

  const unknown = targets.filter((t) => !KNOWN_TARGETS.includes(t));
  if (unknown.length) {
    fail(`unknown target "${unknown[0]}". Use ${KNOWN_TARGETS.join(', ')}.`, 2);
  }

  const selected = index.skills.filter((skill) => options.includeRepo || skill.scope !== 'repo');
  const roots = [];
  for (const name of Object.keys(TOOL_TARGETS)) {
    if (targets.includes(name)) roots.push(path.join(cwd, TOOL_TARGETS[name].parent, 'skills'));
  }
  if (targets.includes('agents') || targets.includes('dir')) roots.push(localDir);

  const written = [];
  for (const root of roots) await installPayload(index, selected, root, options, written);

  if (targets.includes('agents')) {
    const agentsFile = path.join(cwd, 'AGENTS.md');
    const relDir = path.relative(cwd, localDir).split(path.sep).join('/') || '.';
    const body = (await readFile(path.join(skillsDir, index.agentsBlock), 'utf8'))
      .replaceAll(`\`${LOCAL_DIR}/\``, `\`${relDir}/\``)
      .replaceAll(REFRESH_PLACEHOLDER, refreshCommand(cwd, localDir, options));
    const existing = (await exists(agentsFile)) ? await readFile(agentsFile, 'utf8') : null;
    await writeFileIfNeeded(agentsFile, mergeAgentsBlock(existing, body), options, written);
  }

  console.log(`foreveryone-design-system ${index.version} - targets: ${targets.join(', ')}`);
  for (const line of written) console.log(`  ${line}`);
  if (options.dryRun) console.log('\nDry run: nothing was written.');
}

async function main() {
  const { options, positional } = parseArgs(process.argv.slice(2));

  if (options.version) {
    const pkg = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));
    console.log(pkg.version);
    return;
  }
  if (options.missingValue) {
    console.error(`fe-ds: ${options.missingValue} needs a value\n`);
    console.log(USAGE);
    process.exit(2);
  }
  if (options.help || positional.length === 0) {
    console.log(USAGE);
    return;
  }
  if (options.unknown) {
    console.error(`fe-ds: unknown option "${options.unknown}"\n`);
    console.log(USAGE);
    process.exit(2);
  }

  const [group, command] = positional;
  if (group !== 'skills') {
    console.error(`fe-ds: unknown command "${group}"\n`);
    console.log(USAGE);
    process.exit(2);
  }

  if (command === 'list') return listSkills();
  if (command === 'install') return installSkills(options);
  if (command === 'path') {
    console.log(skillsDir);
    return;
  }

  console.error(`fe-ds: unknown subcommand "${command ?? ''}"\n`);
  console.log(USAGE);
  process.exit(2);
}

main().catch((error) => fail(error.message));
