# Project documents

Read when: creating, writing to or archiving any standard document; handling IDs and supersession.

## Location

- Default: `docs/` at the project root, uppercase file names.
- `AGENTS.md` at the root gets one line: `Design and product context: read docs/CONTEXT.md first.` If the project uses `CLAUDE.md` and it does not already load `AGENTS.md`, propose adding the same line there (confirm first).
- A project may choose another location; `CONTEXT.md` (or the `AGENTS.md` line) records it.

## The set

| File | Holds | Who writes, when |
|---|---|---|
| `CONTEXT.md` | Entry point: product summary, stack, tools, links, source of truth, document language, tool routing, handoff location, index of the other files | Agent, whenever a fact is learned or confirmed |
| `PLAN.md` | Phases, items, status, current and next work | Agent updates status freely; scope changes only with a yes |
| `PRD.md` | Problem, users, goals, metrics, non-goals, requirements, acceptance criteria | Agent proposes ("Proposed"); user approves |
| `IA.md` | Site map, navigation, object model, glossary | Agent proposes; user approves |
| `DESIGN.md` | Tokens, components, UI rules, writing rules | Agent, after confirmation for new rules |
| `CHANGELOG.md` | Dated entries with issue ID or commit | Agent, after every change |
| `DECISIONS.md` | Context, options, choice, reason, date | Agent, only when the user decides |
| `LESSONS.md` | Tried, happened, why it failed, do instead | Agent, whenever an approach is dropped or reverted |
| `OPEN-QUESTIONS.md` | Undecided items | Agent, whenever something cannot be answered from the record |
| `RESEARCH.md` | Sources, findings, evidence strength | On demand |
| `FLOWS.md` | User flows, step lists, entry and exit points | On demand |
| `METRICS.md` | Metric definitions, baselines, targets | On demand |

Create optional files only when there is content for them.

## IDs and entries

| File | ID | Example |
|---|---|---|
| `DECISIONS.md` | `D-###` | `D-012` |
| `LESSONS.md` | `L-###` | `L-007` |
| `OPEN-QUESTIONS.md` | `Q-###` | `Q-004` |
| `PRD.md` requirements | `R-###` | `R-010` |

- IDs never get reused, even after archiving. Find the highest ID (including `docs/archive/`) and add one.
- Every entry has a date (`YYYY-MM-DD`).
- Append-only: add new entries; do not rewrite old ones except to change status.
- A replaced decision keeps its text and gets `Status: Superseded by D-020`. The new decision says `Supersedes D-012`.
- A resolved question gets `Status: Resolved by D-###` (or `Resolved (see CONTEXT)`).
- Cross-reference by ID: a lesson can cite the decision it led to; a changelog line can cite a decision.

## Decision entry

```
## D-012 — <short title>
- Date: 2026-01-15
- Context: <why this came up; issue ID if any>
- Options: (a) ... (b) ...
- Choice: (b) ...
- Reason: <the user's reason, in their words where possible>
- Status: Active
```

## Lesson entry

```
## L-007 — <short title>
- Date: 2026-01-15
- Tried: <approach>
- Happened: <result>
- Why it failed: <cause>
- Do instead: <what to do next time>
```

## Pointer documents

A document may point to where the content really lives (a design-file page, a wiki page, an issue tracker view). Then:
- The file keeps a summary line and the link only.
- Read and write at the real location; never keep a second copy that can drift.
- If the real location cannot be reached in this session, say so and give the exact text to add there.
- Common case: the project already has a root `CHANGELOG.md` (release log). By default, log design changes there with a `Design:` prefix and do not create `docs/CHANGELOG.md`; `CONTEXT.md` records which changelog is in use.

## Products without routes

For browser extensions, CLIs, native apps and embedded widgets, `IA.md` maps surfaces instead of URLs: each place the product appears, how the user reaches it, and what it contains.

## File header

Each file starts with:
```
# <Title>
Summary: <one or two lines on what is here and its current state>
Last updated: YYYY-MM-DD
```
Keep the summary current; it is what agents read first.

## Archiving

- When a file grows long (roughly 300 lines), move entries older than the current quarter to `docs/archive/<YYYY>-Q<n>/<FILE>.md`.
- Leave a line in the live file: `Older entries: docs/archive/2026-Q1/DECISIONS.md`.
- Active decisions stay in the live file regardless of age.
- Archiving is a structural change: confirm first, then log it.

## Document language

`CONTEXT.md` records the document language. Default: follow the project's existing documents and code comments. `init` asks once and saves it. Headings and IDs stay as in the templates so agents can parse them; the content follows the chosen language.
