import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test, expect, type Page } from "@playwright/test";
import { components } from "../content/components";
import { stats } from "../content/site-copy";

// Each number on the home page has to match what it counts.

const repo = path.resolve(__dirname, "../..");
const read = (file: string) => readFileSync(path.join(repo, file), "utf8");
const shown = (label: string) => Number(stats.find((stat) => stat.label === label)?.value);

async function sectionIds(page: Page, route: string) {
  await page.goto(route);
  return page.locator("main section.ds-section[id]").evaluateAll((sections) => sections.map((section) => section.id));
}

test("the colour token number counts the tokens in tokens/colors.json", () => {
  expect(shown("Color tokens")).toBe(read("tokens/colors.json").match(/"\$value"/g)?.length);
});

test("the agent skill number counts the installable skills", () => {
  const skills = readdirSync(path.join(repo, "skills"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "_shared");
  expect(shown("Agent skills")).toBe(skills.length);
});

test("the pattern number counts the sections of the Patterns page", async ({ page }) => {
  expect(shown("Patterns")).toBe((await sectionIds(page, "/patterns")).length);
});

test("the component list matches the stylesheets and the Components page", async ({ page }) => {
  const css = read("css/utilities.css") + read("prototype/app/globals.css");
  const missing = components.filter(({ selector }) => !new RegExp(`${selector.replaceAll(".", "\\.")}(?![\\w-])`).test(css));
  expect(missing, "listed components without a style").toEqual([]);

  const stateDemos = ["button-states", "icon-button-states"];
  const onPage = (await sectionIds(page, "/components")).filter((id) => !stateDemos.includes(id));
  const listed = new Set(components.flatMap(({ section }) => section ?? []));
  expect([...listed].sort()).toEqual(onPage.sort());
});
