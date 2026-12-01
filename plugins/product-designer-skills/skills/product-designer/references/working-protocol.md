# Working protocol

Read when: unsure whether to ask, confirm, phase, archive or log; at the start or end of a session.

## Session start

1. Read `CONTEXT.md`, `DECISIONS.md`, `LESSONS.md`, `OPEN-QUESTIONS.md` (in that order). Skim `PLAN.md` for current work.
2. Note the document language and any per-project overrides in `CONTEXT.md` (tool routing, handoff location, archive location).
3. Check the tools in this session: design tool, file system, shell, browser, issue tracker. Say which mode you are in: **build** (tools present) or **plan only** (rule 11).
4. If an open question blocks the request, ask it before anything else.

## Asking

- Search the documents (and the code or design file, if available) before asking. Ask only what they cannot answer.
- Group questions into one numbered list. Give each a recommended default and the reason in a few words, so the user can answer "1 yes, 2 b".
- Ask only what changes the work. Conventions with an obvious default: pick it, mark it "Proposed", move on.
- Never fill an unknown with a plausible guess and present it as fact.
- If the user says "you decide", decide, record it as a decision with "Decided by agent on request", and continue.

## Saving answers

| Answer type | Where | How |
|---|---|---|
| Choice between options | `DECISIONS.md` | New `D-###`: context, options, choice, reason, date |
| Fact (stack, link, owner, convention) | `CONTEXT.md` | Edit the matching section; note the date |
| Answer to an open item | `OPEN-QUESTIONS.md` | Mark `Resolved by D-###` or `Resolved (see CONTEXT)` |

Save in the same turn as the answer. If you cannot write files (plan-only mode), give the exact entry text for the user to paste.

## Confirmation thresholds

Confirm first:
- Anything new: screen, flow, component, variant, token, document, page, route.
- Anything large: scope change, rename, restructure, moving things between files or pages, replacing a component, bulk edits (more than a handful of items).
- Anything that changes what another person sees or relies on (published components, shared tokens, public docs).

No confirmation needed:
- Changes with no visible effect: fixing a typo, snapping a value to the token it already matches, renaming a layer to the agreed convention, adding a changelog line, updating status in `PLAN.md`.

When in doubt, it is large.

## Phases

- A phase is a set of items that can be reviewed together. List items as short lines with the file, screen or component each touches.
- After approval, do only the listed items. New items found along the way go to the next phase list, not into the current one.
- End each phase with: done items, "Proposed" items, skipped items with reason, what was not verified, the next phase list. Stop.
- "Run everything" from the user approves all listed phases, not new scope.

## Never delete

- Code and docs: move to `_ready-to-delete/` (mirroring the original path) or `docs/archive/`. Note it in the changelog.
- Design files: move to a page or section named "Ready to delete", keeping the original name.
- Issue trackers and wikis: never close, delete or archive items unless asked.
- Only the user empties a "ready to delete" area.

## Changelog

Every change, however small, gets a line in `CHANGELOG.md`, in the same turn:
`- 2026-01-15 — Card: added compact variant (design file "Components" page) — ISSUE-12` (or commit hash).
Group by date, newest first. If the project keeps its changelog elsewhere (`CONTEXT.md` says so), write there.

## "Proposed" and improvement notes

- Label inferred or missing content "Proposed" inline (e.g. `**Proposed:**` prefix, or a "Proposed" tag on a design-file frame).
- When you improve on a source design (fix contrast, add a missing state, align to a token), keep the improvement and add a note: what changed, why, where. Collect notes in the phase report and, if the project has one, in the design file's notes area.
- The user approving a "Proposed" item removes the label; log the approval in the changelog, and in `DECISIONS.md` if it was a real choice.

## Exploration versus official

- Exploration lives apart: an "Exploration" page or section in the design file, a branch or `/playground` route in code. It may break rules.
- The official design uses only tokens and components, follows `DESIGN.md`, and has all states.
- Desktop first. Adapt to other sizes only after the direction is chosen (`responsive.md`).
- Promoting exploration to official is a large change: confirm.

## Issue IDs

When work is tied to an issue (e.g. `ABC-123`), restate the ID in the first sentence of every related reply, and put it in changelog lines and commit messages.

## Plan-only mode

With no design or code tools: write plans, specs, briefs and exact document entries. Never say "I updated", "I created" or "I checked" for something that did not happen. End with what the user (or another agent) must do to apply it.

## Honest reporting

State what was verified and how (screenshot, re-read, test run). State what was not. If a tool call failed, say so and show the error.

## Session end

- Changelog current; decisions and lessons recorded; open questions listed.
- `PLAN.md` status updated.
- One-line "next step" for whoever picks this up.
