#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const escape = (value = '') => String(value).replace(/[&<>'\x22]/g, c => `&#${c.charCodeAt(0)};`);
const mime = {'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ttf':'font/ttf','.otf':'font/otf','.woff':'font/woff','.woff2':'font/woff2'};
const uri = (type, bytes) => `data:${type};base64,${Buffer.from(bytes).toString('base64')}`;
async function data(file) {
  const type = mime[extname(file).toLowerCase()];
  if (!type) throw new Error(`Unsupported asset type: ${extname(file)}`);
  return uri(type, await readFile(file));
}

export const GROUNDS = ['lime', 'lavender', 'warm-white'];
export const BLOBS = GROUNDS;
export const FILLS = ['lime', 'lavender', 'warm-white', 'orange'];
export const EXTRAS = ['swirl', 'ring', 'dots'];
export const BLOB_FILES = ['blob-1', 'blob-2', 'blob-3', 'blob-4', 'blob-5', 'blob-6', 'blob-7'];
const SIDES = ['left', 'right'];
const FORBIDDEN_SVG = [[/<text[\s>]/i, '<text>'], [/<image[\s>]/i, '<image>'], [/<(?:linear|radial)Gradient[\s>]/i, 'gradients'], [/<filter[\s>]/i, '<filter>'], [/<foreignObject[\s>]/i, '<foreignObject>']];

/** Check an illustration SVG against role colours; returns a list of problems. */
export function checkIllustrationSvg(svg, palette) {
  const issues = [];
  for (const [re, label] of FORBIDDEN_SVG) if (re.test(svg)) issues.push(`illustration SVG contains ${label}`);
  const allowed = new Set([...FILLS, 'charcoal'].map(id => palette[id].toLowerCase()));
  for (const hex of svg.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []) {
    if (!allowed.has(hex.toLowerCase())) issues.push(`illustration colour ${hex} is not an allowed fill or outline`);
  }
  if (/\brgba?\(|\bhsla?\(|\boklch\(/i.test(svg)) issues.push('illustration SVG must use hex brand values only');
  return issues;
}

const recolor = (svg, hex) => /\bcolor="[^"]*"/.test(svg) ? svg.replace(/\bcolor="[^"]*"/, `color="${hex}"`) : svg.replace('<svg ', `<svg color="${hex}" `);

export async function compose(brief, base) {
  for (const key of ['title', 'subtitle', 'alt']) if (!brief[key]?.trim()) throw new Error(`${key} is required`);
  for (const key of ['fontRegular', 'fontBold', 'tokens', 'palette']) if (!brief[key]) throw new Error(`${key} is required`);
  if (!/^Cover: .+\. .+\. Illustration of .+\.$/.test(brief.alt.trim())) throw new Error('alt must follow "Cover: {title}. {subtitle}. Illustration of {objects}."');
  if (!SIDES.includes(brief.side)) throw new Error('side must be left or right (the illustration half)');
  if (!GROUNDS.includes(brief.background)) throw new Error(`background must be one of ${GROUNDS.join(', ')}`);
  if (!BLOBS.includes(brief.blobColor) || brief.blobColor === brief.background) throw new Error(`blobColor must be one of ${BLOBS.join(', ')} and differ from the background`);
  if (!BLOB_FILES.includes(brief.blob)) throw new Error(`blob must be one of ${BLOB_FILES.join(', ')}`);
  const tilt = brief.tilt ?? 7;
  if (!Number.isFinite(tilt) || Math.abs(tilt) < 5 || Math.abs(tilt) > 10) throw new Error('tilt must be 5 to 10 degrees, either direction');
  const extras = brief.extras ?? [];
  if (!Array.isArray(extras) || extras.length > 3) throw new Error('extras allows at most 3 entries');
  for (const extra of extras) if (!EXTRAS.includes(extra)) throw new Error(`extra "${extra}" is not one of ${EXTRAS.join(', ')}`);
  if (new Set(extras).size !== extras.length) throw new Error('extras must not repeat');
  if (!brief.illustration) throw new Error('illustration is required');
  if (!brief.illustrationObjects?.trim()) throw new Error('illustrationObjects is required');

  const palette = Object.fromEntries(JSON.parse(await readFile(resolve(base, brief.palette), 'utf8')).colors.map(c => [c.id, c.hex]));
  const tokenFile = JSON.parse(await readFile(resolve(base, brief.tokens), 'utf8'));
  const tokens = tokenFile.tokens.filter(t => t.surface === 'digital');
  const token = name => {
    const found = tokens.find(t => t.css === name);
    if (!found) throw new Error(`Missing digital token ${name}`);
    return found.value;
  };
  for (const name of ['--color-brand-charcoal', '--spacing-24', '--spacing-16', '--font-size-4xl', '--line-height-snug', '--line-height-normal', '--font-size-2xl', '--radius-pill']) token(name);
  const family = token('--font-family-heading').split(',')[0].trim().replaceAll(String.fromCharCode(39), '').replaceAll(String.fromCharCode(34), '');

  const illustrationFile = resolve(base, brief.illustration);
  const ext = extname(illustrationFile).toLowerCase();
  let illustration;
  if (ext === '.svg') {
    const svg = await readFile(illustrationFile, 'utf8');
    const issues = checkIllustrationSvg(svg, palette);
    if (issues.length) throw new Error(issues.join('; '));
    illustration = uri('image/svg+xml', svg);
  } else if (['.png', '.webp', '.jpg', '.jpeg'].includes(ext)) {
    if (!brief.illustrationSource?.trim() || !brief.prompt?.trim()) throw new Error('a raster illustration needs illustrationSource and prompt');
    illustration = await data(illustrationFile);
  } else throw new Error(`Unsupported illustration type: ${ext}`);

  const blobSvg = recolor(await readFile(resolve(here, '../assets', `${brief.blob}.svg`), 'utf8'), palette[brief.blobColor]);
  const swirlSvg = recolor(await readFile(resolve(here, '../assets/doodle-swirl.svg'), 'utf8'), palette.charcoal);
  const [regular, bold, logo] = await Promise.all([
    data(resolve(base, brief.fontRegular)), data(resolve(base, brief.fontBold)),
    data(resolve(here, '../assets/foreveryone-stacked.png')),
  ]);
  const cssVars = tokens.map(t => `${t.css}:${t.value};`).join('\n');
  const right = brief.side === 'right';
  const extraMarkup = extras.map(e => e === 'swirl' ? `<img class='x-swirl' src='${uri('image/svg+xml', swirlSvg)}' alt=''>` : e === 'ring' ? `<span class='x-ring'></span>` : `<span class='x-dots'><i></i><i></i><i></i></span>`).join('');
  return `<!doctype html>
<html lang='${escape(brief.language ?? 'en-GB')}'><head><meta charset='utf-8'><meta name='viewport' content='width=1600'><title>${escape(brief.title)}</title>
<style>
@font-face{font-family:'${escape(family)}';font-weight:400;src:url('${regular}')}
@font-face{font-family:'${escape(family)}';font-weight:700;src:url('${bold}')}
:root{${cssVars}
--cv-width:1600px;--cv-height:560px;--cv-half:800px;--cv-inset-x:var(--spacing-24);--cv-inset-y:var(--spacing-16);--cv-logo-height:84px;--cv-clear:24px;--cv-title-size:var(--font-size-4xl);--cv-sub-size:calc(var(--font-size-2xl) * 1.333333);--cv-blob-width:760px;--cv-blob-shift:-80px;--cv-art-size:340px;--cv-tilt:${tilt}deg;--cv-zero:0px;}
*{box-sizing:border-box}html,body{margin:var(--cv-zero);width:var(--cv-width);height:var(--cv-height)}
.cover{position:relative;width:var(--cv-width);height:var(--cv-height);overflow:hidden;background:var(--color-brand-${brief.background});color:var(--color-brand-charcoal);font-family:var(--font-family-body);letter-spacing:var(--letter-spacing-normal)}
.text{position:absolute;top:var(--cv-zero);bottom:var(--cv-zero);left:${right ? 'var(--cv-zero)' : 'var(--cv-half)'};width:var(--cv-half);padding:var(--cv-inset-y) var(--cv-inset-x);display:flex;flex-direction:column;justify-content:space-between}
.logo{display:block;height:var(--cv-logo-height);width:auto;align-self:flex-start}
.copy{display:flex;flex-direction:column;gap:var(--spacing-4)}
h1{margin:var(--cv-zero);font-family:var(--font-family-heading);font-size:var(--cv-title-size);font-weight:var(--font-weight-bold);line-height:var(--line-height-snug);overflow-wrap:normal}
.sub{margin:var(--cv-zero);font-size:var(--cv-sub-size);font-weight:var(--font-weight-medium);line-height:var(--line-height-normal)}
.art{position:absolute;top:var(--cv-zero);bottom:var(--cv-zero);left:${right ? 'var(--cv-half)' : 'var(--cv-zero)'};width:var(--cv-half)}
.blob{position:absolute;top:50%;${right ? 'right' : 'left'}:var(--cv-blob-shift);width:var(--cv-blob-width);height:auto;transform:translateY(-50%)}
.blob svg{display:block;width:100%;height:auto}
.illustration{position:absolute;top:50%;left:50%;width:var(--cv-art-size);height:var(--cv-art-size);object-fit:contain;transform:translate(-50%,-50%) rotate(var(--cv-tilt))}
.dot{position:absolute;top:var(--spacing-8);${right ? 'right' : 'left'}:var(--spacing-8);width:var(--spacing-8);height:var(--spacing-8);border-radius:var(--radius-pill);background:var(--color-brand-orange)}
.x-swirl{position:absolute;bottom:var(--spacing-8);${right ? 'left' : 'right'}:var(--spacing-16);width:var(--spacing-24);height:auto}
.x-ring{position:absolute;top:var(--spacing-16);${right ? 'left' : 'right'}:var(--spacing-16);width:var(--spacing-16);height:var(--spacing-16);border:var(--spacing-1) solid var(--color-brand-charcoal);border-radius:var(--radius-pill)}
.x-dots{position:absolute;bottom:var(--spacing-16);${right ? 'right' : 'left'}:var(--spacing-16);display:flex;gap:var(--spacing-4)}
.x-dots i{display:block;width:var(--spacing-4);height:var(--spacing-4);border-radius:var(--radius-pill);background:var(--color-brand-charcoal)}
</style></head><body><main class='cover' aria-label='${escape(brief.alt)}'>
<div class='text'><img class='logo' src='${logo}' alt='ForEveryone'><div class='copy'><h1>${escape(brief.title)}</h1><p class='sub'>${escape(brief.subtitle)}</p></div></div>
<div class='art'><div class='blob' aria-hidden='true'>${blobSvg}</div><img class='illustration' src='${illustration}' alt=''><span class='dot'></span>${extraMarkup}</div>
</main><script>
window.feCoverValidate=async()=>{
 const issues=[];
 const family=${JSON.stringify(family)};
 try{await Promise.all([document.fonts.load('400 16px '+JSON.stringify(family)),document.fonts.load('700 16px '+JSON.stringify(family))])}catch{issues.push('Required font failed to load')}
 await document.fonts.ready;
 for(const img of document.images)try{await img.decode()}catch{issues.push('Image failed to decode')}
 const faces=Array.from(document.fonts);
 for(const weight of ['400','700'])if(!faces.some(f=>f.family.replaceAll(String.fromCharCode(34),'').replaceAll(String.fromCharCode(39),'')===family&&f.weight===weight&&f.status==='loaded'))issues.push('Required font failed: '+weight);
 const box=s=>document.querySelector(s).getBoundingClientRect();
 const lines=s=>{const e=document.querySelector(s);return Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight))};
 const title=box('h1'),sub=box('.sub'),logo=box('.logo'),copy=box('.copy'),art=box('.illustration'),text=box('.text');
 if(lines('h1')>2)issues.push('Title exceeds 2 lines; obtain approved shorter copy');
 if(lines('.sub')>2)issues.push('Subtitle exceeds 2 lines; obtain approved shorter copy');
 if(document.querySelector('h1').scrollWidth>title.width+1)issues.push('Title overflows horizontally');
 if(copy.top<logo.bottom+24)issues.push('Logo clear space collision');
 if(logo.left<96||logo.top<64||copy.bottom>496)issues.push('Content exceeds safe inset');
 if(copy.left<(${right ? 96 : 896})||copy.right>(${right ? 704 : 1504}))issues.push('Copy leaves its half');
 const half=${right ? '[800,1600]' : '[0,800]'};
 if(art.left<half[0]||art.right>half[1])issues.push('Illustration leaves its half');
 return {ok:issues.length===0,issues,width:1600,height:560};
};
</script></body></html>`;
}

/** Compose a batch; rejects adjacent same layouts and reused illustrations. */
export async function composeBatch(briefs, base) {
  if (!Array.isArray(briefs) || !briefs.length) throw new Error('covers must be a non-empty array');
  briefs.forEach((b, i) => {
    if (i && b.side === briefs[i - 1].side && b.background === briefs[i - 1].background) throw new Error(`covers ${i} and ${i + 1} share side and background`);
    if (briefs.findIndex(o => o.illustration === b.illustration) !== i) throw new Error(`illustration ${b.illustration} is reused; make one per cover`);
  });
  return Promise.all(briefs.map(b => compose(b, base)));
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cover';

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [input, output] = process.argv.slice(2);
    if (!input || !output) throw new Error('Usage: node compose.mjs brief.json cover.html | batch.json out-dir');
    const brief = JSON.parse(await readFile(resolve(input), 'utf8'));
    const base = dirname(resolve(input));
    if (brief.covers) {
      const shared = brief.shared ?? {};
      const pages = await composeBatch(brief.covers.map(c => ({ ...shared, ...c })), base);
      await mkdir(resolve(output), { recursive: true });
      for (const [i, html] of pages.entries()) {
        const file = resolve(output, `${String(i + 1).padStart(2, '0')}-${slug(brief.covers[i].title)}.html`);
        await writeFile(file, html, { flag: 'wx' });
        console.log(file);
      }
    } else {
      await writeFile(resolve(output), await compose(brief, base), { flag: 'wx' });
      console.log(resolve(output));
    }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
