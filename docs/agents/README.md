# Agent support

One shared repository contract and one set of skill sources serve Claude Code,
Codex, Grok Build, and Cursor.

## Loading map

| Tool | Project instructions | Shared rules | Skill discovery |
| --- | --- | --- | --- |
| Claude Code | `CLAUDE.md` imports root `AGENTS.md` | Native rule pointers to `AGENTS.md`; CSS and token path scopes | Generated `.claude/skills/` |
| Cursor | Root `AGENTS.md`; `.cursor/AGENTS.md` points to it | `.cursor/rules/*.mdc` point to root rule sections | `.claude/skills/`, `.agents/skills/` links |
| Codex | Root `AGENTS.md` | Shared rules in the root entry | `.agents/skills/` links |
| Grok Build | Root `AGENTS.md` and `CLAUDE.md` | Shared rules in `AGENTS.md` | `.agents/skills/` or `.claude/skills/` |

The domain index is [docs/AGENTS.md](../AGENTS.md). The
[task contract](agent-contract.md) defines verification and source boundaries;
[runtime policy](runtime-policy.md) defers permissions to the active tool and the
user's authorization. The prototype audit contract lives in root `AGENTS.md`, imported by `CLAUDE.md`.

## Maintenance

- Edit repository-wide instructions in root `AGENTS.md`, not three parallel entry files.
- Edit domain documentation in `docs/AGENTS.md`; native rule files contain only references and attachment metadata.
- Edit consumer skills in `skills/`, then run `npm run skills:build`.
- Commit the generated `dist/skills/` and `.claude/skills/` output, and one `.agents/skills/<entry>` link to `../../.claude/skills/<entry>` per entry (`git add -f`). `npm test` and CI check drift.

Other projects use the [consumer installer](../agent-skills.md). It writes `.claude/skills/`
and `.agents/skills/` by default. Use `--target grok` for the shared `.agents/skills/` layout or `--target cursor` for `.cursor/skills/`.

## Official references

- [Claude Code instruction imports](https://code.claude.com/docs/en/memory#import-additional-files)
- [Claude Code skill directories](https://code.claude.com/docs/en/skills#choose-where-skills-load)
- [Cursor skill discovery](https://cursor.com/docs/skills)
- [Codex repository instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills)
