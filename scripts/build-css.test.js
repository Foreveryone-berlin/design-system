#!/usr/bin/env node

/* eslint-disable no-console */

const fs = require("fs");
const path = require("path");
const { loadAllTokens, resolveTokenValue } = require("./token-utils");

const ROOT_DIR = path.resolve(__dirname, "..");
const TOKENS_DIR = path.join(ROOT_DIR, "tokens");
const OUTPUT_PATH = path.join(ROOT_DIR, "css", "custom-properties.css");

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

function assertIncludes(haystack, needle, name) {
  if (haystack.includes(needle)) ok(name);
  else fail(name, `expected output to include "${needle}"`);
}

function assertNonEmptyVar(css, varName) {
  const re = new RegExp(`--${varName}:\\s*([^;]+);`);
  const m = css.match(re);
  if (!m) return fail(`var --${varName} declared`, "not found in output");
  const value = m[1].trim();
  if (!value) return fail(`var --${varName} non-empty`, "empty value");
  if (/^\{[^}]+\}$/.test(value)) {
    return fail(`var --${varName} resolved`, `unresolved ref ${value}`);
  }
  ok(`var --${varName} = ${value}`);
}

function walkLeaves(node, currentPath, visit) {
  if (!node || typeof node !== "object") return;
  if ("$value" in node || "$type" in node) {
    visit(currentPath, node);
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    walkLeaves(child, currentPath.concat(key), visit);
  }
}

function validateDtcg(file, json) {
  if (!json || typeof json !== "object") {
    return fail(`${file} is JSON object`, "top-level is not an object");
  }
  walkLeaves(json, [], (leafPath, leaf) => {
    const dotted = leafPath.join(".");
    if (!("$value" in leaf)) {
      return fail(`${file} ${dotted} has $value`, "missing $value");
    }
    if (!("$type" in leaf)) {
      return fail(`${file} ${dotted} has $type`, "missing $type");
    }
    const v = leaf.$value;
    if (typeof v === "string" && /^\{[^}]+\}$/.test(v.trim())) {
      try {
        resolveTokenValue(MERGED_TOKENS, dotted);
      } catch (error) {
        return fail(
          `${file} ${dotted} reference`,
          `invalid DTCG ref ${v}; ${error.message}`,
        );
      }
    }
    ok(`${file} ${dotted} (${leaf.$type})`);
  });
}

console.log("# token JSON DTCG shape");
const MERGED_TOKENS = loadAllTokens();
const tokenFiles = fs
  .readdirSync(TOKENS_DIR)
  .filter((f) => f.endsWith(".json") && f !== "index.json");

for (const f of tokenFiles) {
  const json = JSON.parse(fs.readFileSync(path.join(TOKENS_DIR, f), "utf8"));
  validateDtcg(f, json);
}

// Generate in memory and compare: the test must not rewrite the committed file.
console.log("\n# build-css.js output (in memory)");
let generated = null;
try {
  const { buildCss } = require("./build-css");
  generated = buildCss(MERGED_TOKENS);
  ok("buildCss() runs");
} catch (e) {
  fail("buildCss() runs", String(e.stack || e.message));
}

if (!fs.existsSync(OUTPUT_PATH)) {
  fail("custom-properties.css exists", OUTPUT_PATH);
} else {
  ok("custom-properties.css exists");
  const css = fs.readFileSync(OUTPUT_PATH, "utf8");
  if (generated !== null) {
    if (generated === css) ok("committed custom-properties.css matches tokens");
    else fail("committed custom-properties.css matches tokens", "run node scripts/build-css.js");
  }

  console.log("\n# generated CSS smoke");
  assertIncludes(css, "AUTO-GENERATED", "header banner present");
  assertIncludes(css, ":root {", ":root block present");

  const requiredVars = [
    "color-brand-primary",
    "color-brand-secondary",
    "color-brand-dark",
    "color-accent",
    "color-soft-lavender",
    "color-status-error",
    "color-status-success",
    "color-white",
    "color-black",
    "font-family-heading",
    "font-family-accent",
    "font-family-body",
    "font-family-fallback",
    "font-family-mono",
    "font-weight-regular",
    "font-size-base",
    "spacing-1",
    "spacing-4",
    "spacing-32",
    "radius-pill",
    "shadow-card",
    "shadow-header",
    "transition-base",
  ];
  for (const v of requiredVars) assertNonEmptyVar(css, v);

  console.log("\n# ordinary heading size contract");
  const headingSizes = { h1: "2.75rem", h2: "2rem", "h1-mobile": "2rem", "h2-mobile": "1.5rem" };
  for (const [role, size] of Object.entries(headingSizes)) {
    assertIncludes(css, `--font-size-${role}: ${size};`, `${role} emits its semantic heading size`);
  }
  const typography = fs.readFileSync(path.join(ROOT_DIR, "css", "typography.css"), "utf8");
  assertIncludes(typography, "font-size: var(--font-size-h1);", "desktop H1 uses its semantic role");
  assertIncludes(typography, "font-size: var(--font-size-h2);", "desktop H2 uses its semantic role");
  if (/font-size:\s*var\(--font-size-(?:3xl|4xl)\)/.test(typography)) {
    fail("ordinary headings never select display sizes", "display scale used in typography.css");
  } else ok("ordinary headings never select display sizes");
}

console.log("\n# browser CSS uses rem, not px (media query breakpoints use px)");
{
  const files = [
    "css/base.css",
    "css/typography.css",
    "css/utilities.css",
    ...fs.readdirSync(path.join(ROOT_DIR, "css", "integrations")).map((f) => `css/integrations/${f}`),
    "prototype/app/globals.css",
    ...fs.readdirSync(path.join(ROOT_DIR, "prototype", "app", "_components"))
      .filter((f) => f.endsWith(".css"))
      .map((f) => `prototype/app/_components/${f}`),
  ];
  for (const file of files) {
    const source = fs.readFileSync(path.join(ROOT_DIR, file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const mediaRem = (source.match(/@media[^{]*\{/g) ?? []).filter((prelude) => /\d(\.\d+)?rem\b/.test(prelude));
    if (mediaRem.length) fail(`${file} media queries use px`, mediaRem.slice(0, 3).join(" | "));
    else ok(`${file} media queries use px`);
    const hits = source.replace(/@media[^{]*\{/g, "").match(/(?<![\w.])\d*\.?\d+px\b/g) ?? [];
    if (hits.length) fail(`${file} has no px lengths outside media queries`, hits.slice(0, 5).join(", "));
    else ok(`${file} has no px lengths outside media queries`);
  }
}

console.log(`\n# results: ${passed} passed, ${failures} failed`);
if (failures > 0) process.exit(1);
