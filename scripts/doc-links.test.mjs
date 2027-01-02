#!/usr/bin/env node
// Agents follow the links in spec/ and skills/ to find a contract, so each one
// has to lead to a file that exists.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
for (const dir of ['spec', 'skills']) {
  for (const entry of readdirSync(path.join(root, dir), { recursive: true })) {
    if (!entry.endsWith('.md')) continue;
    const file = path.join(root, dir, entry);
    for (const [, link] of readFileSync(file, 'utf8').matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = link.split('#')[0];
      if (!target || /^[a-z]+:/i.test(target)) continue;
      if (!existsSync(path.resolve(path.dirname(file), target))) {
        failures.push(`${path.relative(root, file)} -> ${link}`);
      }
    }
  }
}

if (failures.length) {
  console.error('Links to missing files:');
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}
console.log('doc-links: every link in spec/ and skills/ leads to a file');
