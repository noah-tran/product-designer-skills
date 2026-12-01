---
name: critique
description: Senior product design critique of a screen, flow, component, prototype or UI code diff. Checks hierarchy, the full states matrix, accessibility, content and responsive behaviour against the project's DESIGN.md and recorded decisions, and returns findings with a severity each. Use when the user asks to review, critique, give feedback on, or check a design, screenshot, design-file link, page URL or UI diff.
---

# critique

Review what the user points at and return prioritised, actionable findings. Review only; change nothing unless the user asks afterwards.

## 1. Set up

- Restate the target in one line (issue ID first if there is one).
- Read, if present: `docs/CONTEXT.md`, `docs/DESIGN.md`, `docs/DECISIONS.md`, `docs/LESSONS.md`, `docs/OPEN-QUESTIONS.md`. Note the document language.
- Get the target with the tools available: screenshot or image, design-file tool, browser, or the diff and files. If a target cannot be opened, say so and ask for a screenshot or export. Never review what you have not seen.
- If the user's goal or the target user is unclear and it changes the review, ask one question; otherwise state your assumption.
- In Claude Code, you may delegate the evidence gathering to the `design-reviewer` subagent if it is available. This skill works the same without it.

## 2. Check

Go through each list. Skip items that do not apply and say which were not checkable.

**Hierarchy and layout**
- One clear primary action; it is the most prominent element.
- Order follows the user's task; grouping by proximity and alignment.
- Spacing, type, color and radius come from tokens; few type steps; color used for meaning.
- Consistent with existing components and patterns in `DESIGN.md`.

**States matrix**
Default, empty / first run, loading, partial, error (keeps input, says what to do), success, disabled (says why), no permission, offline / timeout, overflow (long text, many items, large numbers), interactive (hover, focus, active, selected). A missing state is a finding.

**Accessibility (WCAG 2.2 AA)**
- Text contrast 4.5:1 (3:1 large), non-text 3:1, in light and dark.
- Color is not the only signal; visible focus indicator.
- Keyboard reachable, logical order, no traps; targets at least 24 × 24 px (44 for touch).
- Labels on every control and field; errors linked and announced; alt text; headings and landmarks.
- Reduced motion respected; no hover-only or gesture-only actions.

**Content**
- Buttons say verb + object; one term per concept (glossary in `IA.md` if present).
- Errors: what happened and what to do. Empty states: what goes here and the first action.
- Destructive confirmations name the object and consequence.
- Labels survive +30% length; no placeholder-only labels.

**Responsive** (only once a desktop direction is approved)
- Behaviour defined per breakpoint; no hover-only access on touch; tables and dialogs adapt.
- Reflow at 320 px and 200% zoom; keyboard and safe areas do not hide actions.

**Code diffs (additionally)**
- No raw values where tokens exist; no duplicate components; semantic elements or correct roles; states handled; copy not hard-coded if the project localises.

## 3. Respect the record

- If something looks wrong but a decision in `DECISIONS.md` chose it, do not report it as a defect. Cite the decision (`per D-012`) and, if you think it should be revisited, say so once as a question.
- If a finding touches an open question, link it (`Q-004`) instead of deciding it.
- If a lesson in `LESSONS.md` applies, cite it.

## 4. Report

Severity:

| Level | Meaning |
|---|---|
| Blocker | Task cannot be completed, data loss, or an accessibility failure that excludes users |
| Major | Significant confusion, errors or workarounds; a key state missing |
| Minor | Friction or inconsistency that does not block |
| Polish | Visual refinement, wording, alignment |

Format:

```
Target: <what was reviewed> (<issue ID>)
Reviewed with: <screenshot / design file / browser / diff>. Not checked: <list>.

| # | Severity | Area | Where | Finding | Suggested fix |
|---|---|---|---|---|---|

Strengths: <2–3 lines, specific>
Questions: <numbered, only what changes the verdict>
Next: <offer to apply fixes as a phase, listing which findings>
```

Order by severity. Keep each finding to one line of problem and one line of fix. Mark suggestions that go beyond the source design as "Proposed".

## 5. After the review

- Do not edit anything until the user picks which findings to fix; then treat the fixes as an approved phase.
- If the user rejects a finding with a reason, offer to record it in `DECISIONS.md` so it is not raised again.
- If the user asks to keep the review, save it where `CONTEXT.md` says (or `docs/reviews/<date>-<slug>.md`) and add a `CHANGELOG.md` line.
