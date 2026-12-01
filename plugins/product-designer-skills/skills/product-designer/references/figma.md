# Design files (Figma and similar)

Read when: a design-file tool (such as a Figma MCP server or plugin) is available, or the user shares a design-file link.

## Without a design-file tool

Plan only: describe frames, components and changes precisely enough for the user to apply them. Never claim to have read or edited the file. If the user shares a link and no tool can open it, say so and ask for a screenshot or export.

## Before editing

- Read before writing: get the file structure, the relevant page, components and variables first.
- Record the file link and its role (source of truth, exploration, archive) in `CONTEXT.md`.
- Follow any skill or guide that the design tool itself requires before writing.
- Confirm new pages, components, variables and any bulk change (`working-protocol.md`).

## File structure (default; `CONTEXT.md` overrides)

- **Cover / Index**: what the file is, status, links to docs.
- **Exploration**: options, sketches, rejected directions (kept, labelled).
- **Official** pages: one per feature or flow, desktop first; responsive sizes beside or on a separate page after the direction is approved.
- **Components** (internal) if the file has local components.
- **Ready to delete**: anything to be removed. Never delete directly.

## Working rules

- Use library components and variables; do not detach. If a change needs a detach, it is a component change: propose it.
- Bind every fill, stroke, spacing, radius and type style to a variable or style.
- Use auto layout for anything that should resize.
- Name layers and frames meaningfully; frames for screens: `<Flow> / <Screen> / <State>`.
- Set up light and dark via variable modes.
- Mark "Proposed" frames visibly (tag or label) and keep improvement notes next to them.
- After each edit, take a screenshot and check it; report what was verified.

## Changes and logging

- Each change gets a changelog line (in `docs/CHANGELOG.md`, or the file's own changelog page if `CONTEXT.md` says so).
- Moving or renaming pages and components is large: confirm first.

## Design to code, code to design

- When code exists, compare components and tokens by name; mismatches are `audit` findings.
- When generating code from a design, map to the project's existing components first; list anything unmapped.
