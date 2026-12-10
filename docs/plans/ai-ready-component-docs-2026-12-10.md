# Find and implement interactive components from the contracts

## Context

The component index names CSS classes but not when to choose a dropdown, disclosure, or modal. Their contracts omit state combinations or keyboard details that the prototype implements. Keep the existing Markdown interface and generated token data.

Git: local task branch; release integration belongs to the Desktop handoff.

## Assumptions tested

| Check | Result | Decision |
|---|---|---|
| Component index and root llms.txt | Consumers already read Markdown contracts. | Add selection and missing-component guidance to the index. |
| FaqDemo.tsx | One active ID controls the class, expansion and inert state. | Document both states, keyboard operation and the example default. |
| Dropdown demo and Popup.tsx | Navigation uses ordinary links; the modal has a native close event and restores focus. | Separate link and button keys from modal keys, and document invalid combinations. |

## Changes and verification

Revise the existing index and the FAQ, dropdown and popup references in spec/components/. Compare every documented state to the prototype and shared CSS. Use a reader check on component choice, modal focus, FAQ state and disabled navigation. Run npm test and git diff --check. Add one Unreleased entry and record both worktrees in the existing Desktop release handoff.
