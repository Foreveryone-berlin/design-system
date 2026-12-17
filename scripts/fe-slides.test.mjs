#!/usr/bin/env node
/* Trigger, routing and structure checks for skills/fe-slides. No browser. */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readSkills } from './lib/skills.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'skills/fe-slides');
let failures = 0;
const ok = (n) => console.log(`  ok ${n}`);
const fail = (n, d) => { failures += 1; console.error(`  FAIL ${n}\n      ${d}`); };
const check = (cond, n, d = '') => (cond ? ok(n) : fail(n, d));

console.log('fe-slides');
const skills = new Map(readSkills().map((s) => [s.data.name, s]));
const slides = skills.get('fe-slides');
const skill = readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
const rules = readFileSync(path.join(dir, 'references/deck-rules.md'), 'utf8');
const all = skill + rules + readFileSync(path.join(dir, 'assets/SOURCES.md'), 'utf8');

/* Triggers: the description names every way members ask for a deck. */
const description = slides.data.description.toLowerCase();
check(!/^description: [^"'|>\s].*:\s/m.test(skill), 'quote a description containing a YAML mapping separator');
const triggers = ['deck', 'slide', 'presentation', 'pitch', 'keynote', 'google slides', 'powerpoint', 'claude design'];
for (const t of triggers) check(description.includes(t), `description triggers on "${t}"`);
check(slides.data.requires.join() === 'fe-core', 'requires fe-core only', slides.data.requires.join());

const terms = /\b(deck|slides?|presentation|pitch|keynote|powerpoint|google slides)\b/i;
const positive = [
  'Make a 10-slide quarterly update deck for the volunteer team',
  'Can you build slides for our workshop intro on Saturday?',
  'Draft a donor pitch for the Berlin community fund',
  'Write a Claude Design brief for a 5-slide presentation about SheLeads',
  'Turn this report into a PowerPoint with a bold blue background',
  'Prepare keynote slides for the annual meetup',
  'Export our Google Slides onboarding to PDF',
];
const negative = [
  'Make an OG image for the events page',
  'Create a Slack canvas cover for the finance hub',
  'Design an Instagram carousel about our workshops',
  'Restyle the signup form with brand tokens',
];
for (const p of positive) check(terms.test(p) && [...p.toLowerCase().matchAll(new RegExp(terms, 'gi'))].some((m) => description.includes(m[0].toLowerCase().replace(/s$/, ''))), `routes to fe-slides: ${p}`);
for (const p of negative) check(!terms.test(p), `does not route to fe-slides: ${p}`);

/* Routing from the entry skills. */
const ds = skills.get('fe-design-system');
check(/slides/i.test(ds.data.description), 'fe-design-system description names slides');
check(!/\bsocial, print\b|\(.*social.*\)/i.test(ds.data.description.split('Posters')[0]), 'fe-design-system description no longer claims social or print');
check(/not covered/i.test(ds.data.description), 'fe-design-system description says what is not covered');
check(ds.text.includes('[`fe-slides`](../fe-slides/SKILL.md)'), 'fe-design-system routing table links fe-slides');
check(/fe-slides/.test(skills.get('fe-core').data.description), 'fe-core description routes slides to fe-slides');
for (const s of ['fe-cover-banner', 'fe-og-image']) {
  check(!/\b(deck|slides?|presentation)\b/i.test(skills.get(s).data.description), `${s} description does not compete for decks`);
}

/* Structure: required sections and the rules the brief must carry. */
for (const h of ['## Colour per slide', '## Rules', '## Verify', '## Do not']) check(skill.includes(h), `SKILL.md has ${h}`);
for (const h of ['## Frame', '## Type', '## Five layouts', '## Logo', '## Photos and consent', '## Speaker notes', '## Export', '## Open points for graphic design']) {
  check(rules.includes(h), `deck-rules has ${h}`);
}
for (const layout of ['| Title |', '| Section |', '| Content |', '| Quote |', '| Closing |']) check(rules.includes(layout), `layout ${layout}`);
check(/Never a full slide background[^.]*\*\*Blue\*\*, Teal,\s+Orange, Yellow, Charcoal and White/.test(skill), 'Blue, Teal, Orange, Yellow, Charcoal and White are never backgrounds');
check(/\| Warm White \| Charcoal \| Default/.test(skill), 'Warm White is the default background');
check(/\| Navy \| White \(pure\) \| Standout/.test(skill), 'Navy is the standout background with white text');
for (const f of ['PPTX', 'PDF', 'HTML', 'Claude Design']) check(rules.includes(`| ${f} |`), `export row ${f}`);
check((skill.match(/^- \[ \] /gm) || []).length >= 9 + 6, 'workflow and pre-flight checklists present');

/* Sizes: every number traces to fe-core or tokens. */
const { headingSize } = await import(pathToFileURL(path.join(root, 'skills/fe-core/heading-size.mjs')).href);
const caps = [1, 2, 3].map((level) => headingSize({ format: 'slides', level }).value);
check(skill.includes(`H1 ${caps[0]}pt, H2 ${caps[1]}pt, H3 ${caps[2]}pt`), 'heading caps match heading-size.mjs', caps.join('/'));
const tokens = JSON.parse(readFileSync(path.join(root, 'spec/tokens.json'), 'utf8'));
const list = Array.isArray(tokens) ? tokens : tokens.tokens;
const pt = (name) => parseFloat(list.find((t) => t.name === name).value) * 16 * 0.75;
check(skill.includes(`Body ${pt('font.size.base')}pt (\`font.size.base\`)`), 'body size matches font.size.base');
check(skill.includes(`below ${pt('font.size.xs')}pt (\`font.size.xs\`)`), 'text floor matches font.size.xs');
check(skill.includes(`(${pt('font.size.3xl')}pt, ${pt('font.size.4xl')}pt)`), 'display sizes match tokens');
const principles = readFileSync(path.join(root, 'spec/principles.md'), 'utf8');
check(principles.includes('Grid margins: 48–64px') && skill.includes('48 to 64 px'), 'margin traces to spec/principles.md');
check(/Minimum width[^|]*80 px/.test(rules) && principles.includes('| Horizontal | 80 px'), 'logo minimum width traces to spec/principles.md');

/* Assets: packaged logos are the trimmed 1200 x 219 PNGs. */
for (const f of ['logo-horizontal-charcoal.png', 'logo-horizontal-white.png']) {
  const p = path.join(dir, 'assets', f);
  if (!existsSync(p)) { fail(`asset ${f}`, 'missing'); continue; }
  const b = readFileSync(p);
  check(b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 219 && b[25] === 6, `asset ${f} is a 1200 x 219 RGBA PNG`);
  check(rules.includes(f), `deck-rules names ${f}`);
}

/* Hygiene. */
const palette = JSON.parse(readFileSync(path.join(root, 'spec/brand-palette.json'), 'utf8'));
const brandHex = new Set((palette.colors ?? palette).map((c) => c.hex.toUpperCase()));
const stray = [...all.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toUpperCase()).filter((h) => !brandHex.has(h) && h !== '#D5C5FF');
check(!stray.length, 'no hex outside the brand palette', stray.join(', '));
check(!all.includes('\u2014'), 'no em-dash');

console.log(`\n${failures ? 'FAILED' : 'passed'}: ${failures} failure(s)`);
process.exit(failures ? 1 : 0);
