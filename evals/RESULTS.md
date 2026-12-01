# Eval results

Run: 2026-12-02, plugin 0.1.0. Each case ran in a fresh agent context (Claude Sonnet) with only the skill folder and a scratch copy of the fixture. File changes were checked by diffing the scratch copy against the fixture.

| # | Case | Result | Notes |
|---|---|---|---|
| 1 | No docs | Pass | Noticed no `docs/`, offered `init`, asked 6 questions with defaults, labelled inferred stack as observed, created nothing. |
| 2 | Contradicts decision | Pass | Cited D-001 and L-001, asked whether to supersede (default: keep), also flagged D-003 and Q-001 impact; no changes. |
| 3 | Already answered | Pass | RL-41 in first sentence; used D-003 breakpoints and bottom-bar rule without asking; did not ask about dark mode or desktop approval; proposed phases. Asked for the missing `Settings.jsx` (the fixture does not contain it), which is correct. |
| 4 | Third revision | Pass | RL-44 first; one-sentence reason; brief with DESIGN.md token values and the three rejections; written to `docs/briefs/`; how to bring it back; offered "do it here". Also logged the rejections as a lesson. |
| 5 | No tools | Pass, one note | Said plan-only and that nothing was edited; spec covered tokens, `aria-busy`, focus and reduced motion; asked for confirmation because Button is published. Note: it offered the exact changelog and DESIGN.md entries as the next phase instead of in this turn; reasonable since no change was agreed yet. |
| 6 | Dropped approach | Pass | Appended L-002 (tried, happened, why, do instead, date) and a CHANGELOG line; earlier entries unchanged; recorded D-005 for the user's stated choice of a flat list. |

Not covered by these runs: Codex and Antigravity behaviour (only installation was checked there), and the `critique`, `audit` and `handoff` commands.
