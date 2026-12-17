# Consumer agent skills

Guides for AI agents that build or restyle UI with this design system. They
package the rules in `llms.txt`, the token list, and the component docs for use
in another project.

## 12 installable skills

| Skill | Requires | Use when |
| --- | --- | --- |
| **`fe-design-system`** | none | Locate maintained sources and route the task to core conventions and a specialist |
| **`fe-core`** | none | New UI: tokens, `fe-*` components, brand colour and a11y baselines |
| **`fe-tokens`** | `fe-core` | Resolve or extend tokens by role; OKLCH extensions; naming |
| **`fe-token-authoring`** | `fe-core`, `fe-tokens` | Add, change, or remove a token in this repository and regenerate CSS |
| **`fe-components`** | `fe-core` | Build controls from documented `fe-*` contracts and state matrices |
| **`fe-component-authoring`** | `fe-core`, `fe-components` | Add a public component contract, its CSS, and its states |
| **`fe-a11y`** | `fe-core` | Contrast, focus, motion, alt text, WCAG 2.1 AA checks |
| **`fe-redesign`** | `fe-core` | Restyle an existing app onto ForEveryone ([redesign-from-this-system.md](agents/redesign-from-this-system.md)) |
| **`fe-og-image`** | `fe-core` | OG and featured images matched to the destination page, with export and metadata checks |
| **`fe-cover-banner`** | `fe-core` | 1600 x 560 channel and document covers from brand colours, the packaged logo and a new illustration |
| **`fe-slides`** | `fe-core` | 16:9 decks and presentations: layouts, colour per slide, type sizes, logo, notes, accessible export |
| **`photo-curator`** | none | Photo selection, crops, and consent checks in the `design-system` and `foreveryone` repositories only |

## Sources and generated copies

`fe-design-system` adapts the routing skill from the ForEveryone website
repository. It uses portable source discovery and public GitHub endpoints,
without carrying website-local paths or treating the human-facing prototype as
an agent endpoint. Figma governs visual decisions; this repository governs
implementation.

| Path | Audience | Role |
| --- | --- | --- |
| `skills/` | Consumers | Skill sources; edit only here |
| `dist/skills/` | Installer | Generated payload with `index.json`, `tokens.json`, `css/`, `spec/components/`, and the `AGENTS.md` block |
| `.claude/skills/` | Claude Code in this repo | Generated mirror; never edit |
| `.agents/skills/` | Codex, Grok Build, and Cursor | Committed links into `.claude/skills/`; one per entry |
| `docs/skills/` | Maintainers | Workflows for this repo (token update, release); not consumer skills |

After editing a source, run `npm run skills:build`. It regenerates the distribution and
`.claude/skills/`. `npm test` fails when a mirror is stale or an `.agents/skills/` link is missing.
Frontmatter carries `name` and `description` at the top level and `foreveryone`, `requires`,
`docs`, `guide`, and optional `scope` under `metadata` as strings, lists comma-separated, per the
[Agent Skills spec](https://agentskills.io/specification). `scope: "repo"` marks a skill that
only works inside this repository: it stays in this repo's mirrors and the installer skips it.

## Install

From the project that needs the skills, with a local clone of this repository:

```bash
node path/to/design-system/bin/fe-ds.mjs skills list
node path/to/design-system/bin/fe-ds.mjs skills install --dry-run
node path/to/design-system/bin/fe-ds.mjs skills install
```

By default `skills install` writes `.claude/skills/` for Claude Code and `.agents/skills/`
for Codex. Grok Build and Cursor read either directory. Use `--target grok` for
`.agents/skills/` alone or `--target cursor` for `.cursor/skills/`.

`--target` takes a comma-separated subset of `claude`, `codex`, `grok`, `cursor`, `agents`
(payload in `fe-skills/`, or `--dir <path>`, plus a managed
`<!-- foreveryone:skills:start -->` … `end -->` block in the project's `AGENTS.md`),
and `dir` (payload only). Every target gets the same layout as `dist/skills/`. Repo-only skills
(`fe-token-authoring`, `fe-component-authoring`, `photo-curator`) install only with
`--include-repo-skills`. Re-running the installer replaces the payload and the managed block in
place, and removes skills recorded in `.fe-ds-installed.json` that left the index. Grok Build and
Cursor read both `.claude/skills/` and `.agents/skills/`; give each tool one directory with
`--target` to avoid duplicates. Codex reads root
`AGENTS.md`, not `CLAUDE.md` or editor rule folders
([Codex AGENTS.md guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)).
The installer needs no network or API key; the package is private and not on npm.

## GitHub discovery

Agents that only have a URL read the public repository (branch `main`):

- <https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/llms.txt>
- <https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills/index.json>
- <https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills/tokens.json>

The prototype at design.foreveryone.berlin is for people. It sends `noindex, nofollow`
and `Content-Signal: ai-train=no, search=no, ai-input=no`, and `prototype/proxy.ts`
returns 403 to AI crawlers on every path.
