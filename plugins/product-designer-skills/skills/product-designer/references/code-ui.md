# Designing in code

Read when: designing directly in code, or reviewing UI code.

## Before writing UI code

- Find the stack, styling system, component library and token source; record them in `CONTEXT.md` if missing.
- Find how to run the app and preview a screen; record the command.
- Read `DESIGN.md`. If there is none, draft one from the code (`init` does this) and mark it "Proposed".

## Rules

- Tokens: use the project's token source (CSS custom properties, theme config, design-token files). No raw hex, px or ms values in components; add a token (confirm) or use the nearest one and note it.
- Components: reuse existing ones; extend with a prop or variant before creating a new one. New components are confirmed first.
- Keep internal components near their feature; published ones in the shared folder the project uses.
- Light and dark through semantic tokens, never per-component theme checks.
- Every component covers the states matrix (`ux-foundations.md`) and accessibility basics (`accessibility.md`).
- Exploration lives on a separate branch, route or story; it does not change shared components.
- Do not delete files: move to `_ready-to-delete/` and log it.

## Git

- Work on a branch, never directly on the default branch (unless the project's `CONTEXT.md` says otherwise).
- End at commit + push. Do not open a Pull Request.
- Commit messages start with the issue ID when there is one.
- Log each change in `CHANGELOG.md` with the commit hash.

## Verify

- Run the project's lint, type-check and tests if they exist.
- Preview the screen in a browser when tools allow; check light, dark, and the agreed breakpoints; take screenshots.
- Report what ran, what passed, what was not checked.

## Reviewing UI code

Look for: raw values, duplicated components, missing states, missing labels and roles, focus handling, hard-coded copy that should be localised, layout that breaks with long content. Report with severity.
