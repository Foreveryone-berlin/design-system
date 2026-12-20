// Every changelog bullet from 1.30.0 on links the issue or pull request it
// came from, so the changelog and the GitHub release notes copied from it
// always lead back to the discussion. Older entries predate the rule.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIRST_CHECKED = [1, 30, 0];
const LINK = /\]\(https:\/\/github\.com\/Foreveryone-berlin\/design-system\/(?:issues|pull)\/\d+\)/;

const atLeast = (version, floor) => {
  for (let i = 0; i < 3; i++) {
    if (version[i] !== floor[i]) return version[i] > floor[i];
  }
  return true;
};

const failures = [];
let heading = null;
let checked = false;
for (const [index, line] of readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').split('\n').entries()) {
  const section = /^## \[([^\]]+)\]/.exec(line);
  if (section) {
    heading = section[1];
    const version = heading.split('.').map(Number);
    checked = heading === 'Unreleased' || (version.length === 3 && atLeast(version, FIRST_CHECKED));
    continue;
  }
  if (checked && /^- /.test(line) && !LINK.test(line)) {
    failures.push(`CHANGELOG.md:${index + 1} [${heading}] ${line.slice(0, 80)}`);
  }
}

if (failures.length) {
  console.error('Changelog bullets without an issue or pull request link:');
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}
console.log('changelog-links: every checked bullet links an issue or pull request');
