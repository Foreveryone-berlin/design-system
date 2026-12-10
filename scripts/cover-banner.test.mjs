#!/usr/bin/env node
/* Static checks for skills/fe-cover-banner/scripts/compose.mjs. No browser. */
import { copyFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { compose, composeBatch } = await import(pathToFileURL(path.join(root, 'skills/fe-cover-banner/scripts/compose.mjs')).href);
let failures = 0;
const ok = (n) => console.log(`  ok ${n}`);
const fail = (n, d) => { failures += 1; console.error(`  FAIL ${n}\n      ${d}`); };

console.log('cover-banner');
const dir = mkdtempSync(path.join(tmpdir(), 'fe-cover-'));
copyFileSync(path.join(root, 'spec/tokens.json'), path.join(dir, 'tokens.json'));
copyFileSync(path.join(root, 'spec/brand-palette.json'), path.join(dir, 'brand-palette.json'));
copyFileSync(path.join(root, 'skills/fe-core/assets/Outfit.ttf'), path.join(dir, 'Outfit.ttf'));
const svg = (fill, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="8" height="8" fill="${fill}" stroke="#1E1E1E"/>${extra}</svg>`;
const files = { 'a.svg': svg('#E5DCFF'), 'b.svg': svg('#D4E6A8'), 'legacy.svg': svg('#D5C5FF'), 'yellow.svg': svg('#FFD84D'), 'white.svg': svg('#FFFFFF'),
  'text.svg': svg('#E5DCFF', '<text>x</text>'), 'image.svg': svg('#E5DCFF', '<image href="x.png"/>'), 'grad.svg': svg('#E5DCFF', '<linearGradient id="g"/>'), 'filter.svg': svg('#E5DCFF', '<filter id="f"/>') };
for (const [n, t] of Object.entries(files)) writeFileSync(path.join(dir, n), t);

const base = { fontRegular: 'Outfit.ttf', fontBold: 'Outfit.ttf', tokens: 'tokens.json', palette: 'brand-palette.json',
  title: 'Facilitator', subtitle: 'What the role covers', side: 'right', background: 'lime', blob: 'blob-2', blobColor: 'lavender',
  illustration: 'a.svg', illustrationObjects: 'a box', alt: 'Cover: Facilitator. What the role covers. Illustration of a box.' };

async function rejects(name, brief, re) {
  try { await compose({ ...base, ...brief }, dir); fail(name, 'accepted'); }
  catch (e) { re.test(e.message) ? ok(name) : fail(name, e.message); }
}

const html = await compose(base, dir);
html.includes('data:image/png') && html.includes("alt='ForEveryone'") ? ok('logo is embedded') : fail('logo is embedded', 'missing');
/<h1>Facilitator<\/h1>/.test(html) && /<p class='sub'>What the role covers<\/p>/.test(html) ? ok('title and subtitle are live text') : fail('title and subtitle are live text', 'missing');
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/:root\{[\s\S]*?\n--cv-width/, '--cv-width');
/#[0-9a-fA-F]{3,8}\b/.test(css.replace(/url\('data:[^']*'\)/g, '')) ? fail('no hex literal in authored CSS', 'found') : ok('no hex literal in authored CSS');
/class='dot'/.test(html) ? ok('orange dot is always drawn') : fail('orange dot is always drawn', 'missing');

await rejects('missing alt', { alt: '' }, /alt is required/);
await rejects('alt off pattern', { alt: 'A cover' }, /alt must follow/);
await rejects('missing title', { title: '' }, /title is required/);
await rejects('missing fonts', { fontBold: undefined }, /fontBold is required/);
await rejects('Orange blob', { blobColor: 'orange' }, /blobColor/);
await rejects('blob equal to ground', { blobColor: 'lime' }, /blobColor/);
await rejects('Pink ground', { background: 'pink' }, /background/);
await rejects('Navy ground', { background: 'navy' }, /background/);
await rejects('legacy purple fill', { illustration: 'legacy.svg' }, /#D5C5FF/i);
await rejects('Yellow fill', { illustration: 'yellow.svg' }, /#FFD84D/i);
await rejects('White fill', { illustration: 'white.svg' }, /#FFFFFF/i);
await rejects('SVG text', { illustration: 'text.svg' }, /<text>/);
await rejects('SVG image', { illustration: 'image.svg' }, /<image>/);
await rejects('SVG gradient', { illustration: 'grad.svg' }, /gradients/);
await rejects('SVG filter', { illustration: 'filter.svg' }, /<filter>/);
await rejects('more than 3 extras', { extras: ['swirl', 'ring', 'dots', 'swirl'] }, /at most 3/);
await rejects('tilt out of range', { tilt: 20 }, /tilt/);

try {
  await composeBatch(Array.from({ length: 9 }, () => ({ ...base })), dir);
  fail('9-cover identical batch', 'accepted');
} catch (e) { /share side and background/.test(e.message) ? ok('9-cover identical batch is rejected') : fail('9-cover identical batch is rejected', e.message); }
try {
  await composeBatch([base, { ...base, side: 'left', background: 'lavender', blobColor: 'lime' }, { ...base }], dir);
  fail('reused illustration', 'accepted');
} catch (e) { /reused/.test(e.message) ? ok('reused illustration is rejected') : fail('reused illustration is rejected', e.message); }
try {
  await composeBatch([base, { ...base, side: 'left', background: 'lavender', blobColor: 'lime', illustration: 'b.svg' }], dir);
  ok('alternating batch is accepted');
} catch (e) { fail('alternating batch is accepted', e.message); }

console.log(`${failures ? 'FAILED' : 'passed'}`);
process.exit(failures ? 1 : 0);
