# Release Workflow (manual fallback)

> **Authoritative skill:** the user-level `ship` skill. There is no project release skill in `.claude/skills/`. This file is the manual fallback and the reference for what the flow does.

Ship a version from `develop` to `main` and tag it (e.g. v1.0.0).

> The `ship` skill drives this whole flow end-to-end on a trigger phrase ("ship it", "cut release", "release X.Y.Z"), reading this repo's release contract from `AGENTS.md`. Deploy is by Vercel (push to `main`); `.github/workflows/release.yml` only creates the GitHub Release from the tag. The manual steps below remain the fallback.

## Prerequisites

- All work for the release is on `develop`, and the maintainer has checked its preview and said go ([review stop](../../AGENTS.md#release)).
- Build and checks pass: `node scripts/build-css.js`, token JSON valid, no unintended diffs.
- `CHANGELOG.md` has the new version section with date and entries; `[Unreleased]` is ready for next cycle.

## Steps

1. **Finalize CHANGELOG**
   - Move or copy relevant items from `[Unreleased]` into `## [X.Y.Z] - YYYY-MM-DD`.
   - Leave `## [Unreleased]` at the top for future changes.
   - Every bullet ends with links to its issue and pull request. Add the pull request link a bullet still lacks in this commit. `npm test` fails any bullet from 1.30.0 on with neither link.

2. **Commit on `develop`**
   - Use conventional commits, e.g. `chore: release 1.0.0` or `docs: finalize CHANGELOG for 1.0.0`.
   - Include any release-related doc/rule updates in the same or previous commits.

3. **Push `develop`**
   ```bash
   git push origin develop
   ```

4. **Open a pull request**
   - Base: `main`. Compare: `develop`.
   - Use the [PR template](../../.github/PULL_REQUEST_TEMPLATE.md): what changed, token impact, consuming-target action, Figma updated, tested, CHANGELOG updated.

5. **Review and merge**
   - After approval, merge the PR into `main` (merge commit or squash per team preference).

6. **Tag the release on `main`**
   ```bash
   git checkout main
   git pull origin main
   git tag -a v1.0.0 -m "Release 1.0.0"
   git push origin v1.0.0
   ```

7. **Verify production after deploy**
   - Confirm Vercel has deployed the `main` commit to `design.foreveryone.berlin`.
   - Verify the `.vercel.app` → official domain 301 (see [prototype-deploy.md](../prototype-deploy.md)):
     ```bash
     curl -sI -H "Host: fe-design-system.vercel.app" \
       https://fe-design-system.vercel.app/ | grep -i "^location\|^HTTP"
     ```
     Expect `HTTP/2 301` and `location: https://design.foreveryone.berlin/`.
   - Re-fetch og tags on the official domain and run them through the Facebook Sharing Debugger and the Twitter Card Validator. Expect `og:image` 1200×630 (under 1 MB) and a non-empty `alt`.

8. **Update Claude Design**
   - Follow the [release rule](../../AGENTS.md#release): needed when tokens, brand rules or components changed.

9. **Optional**
   - Create a GitHub Release from the tag and paste in the relevant CHANGELOG section.

## Branch rules

- Do not push directly to `main`; use the PR.
- Develop new work on `develop` or feature branches; merge to `develop` first, then release to `main`.
