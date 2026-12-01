---
name: handoff
description: Write a developer handoff spec for a designed screen, flow or component - layout, tokens, component props, states, breakpoints, edge cases, motion, accessibility and acceptance criteria - and optionally a ready-to-paste brief for a coding agent that ends at commit and push to a branch. Use when the user asks for a spec, handoff, dev notes, implementation brief, or to hand a design to developers or a coding agent.
---

# handoff

Turn an approved design into a spec a developer (human or agent) can build from without guessing. Template: `assets/SPEC.md`.

## 1. Set up

- Restate the target in one line (issue ID first if there is one).
- Read, if present: `docs/CONTEXT.md` (where specs go, stack, commands), `docs/DESIGN.md` (tokens, components), `docs/PRD.md` (requirements `R-###`), `docs/DECISIONS.md`, `docs/OPEN-QUESTIONS.md`.
- Get the design with the tools available (design-file tool, screenshots, prototype, existing code). If you cannot see it, ask for screenshots or exports; never spec what you have not seen.
- If the design is still in exploration, or a blocking open question exists, say so and ask before writing the spec.

## 2. Gather

For each screen or component, collect:
- Layout regions, grid, sizing (fixed, fill, hug), spacing tokens.
- Every token used (color, type, space, radius, shadow, motion). Any raw value in the design is flagged: map it to a token or list it as "needs token".
- Components with props and values; whether each is existing, changed or new; internal or published.
- States: default, empty, loading, partial, error, success, disabled, no permission, offline, overflow, hover, focus, active, selected.
- Breakpoint behaviour.
- Copy and its source of truth.
- Motion: trigger, property, duration and easing tokens, reduced-motion fallback.
- Accessibility: roles, accessible names, focus order, keyboard keys, announcements.

Anything you had to infer is "Proposed". Anything unknown is an open question, not a guess.

## 3. Write the spec

Fill `assets/SPEC.md`. Rules:
- Tokens by name, never raw values.
- Acceptance criteria are testable (given / when / then) and link to `R-###` where requirements exist.
- Edge cases are concrete: "name of 120 characters", "0 items", "403 from the API", "slow 3G".
- List "Proposed" items and open questions at the end, not hidden in the body.

Save where `CONTEXT.md` says. If that is a pointer location (issue, wiki), write there and keep no local copy. If nothing is defined, propose `docs/specs/<issue-or-slug>.md` and confirm. Without file or tool access, output the spec in the reply and say it was not saved.

## 4. Coding agent brief (when asked, or when the developer is an agent)

Address the agent directly; end at commit and push. Never ask for a Pull Request.

```
You are implementing <feature> in <repo>. Issue: <ID>.

Read first: docs/CONTEXT.md, docs/DESIGN.md, <spec path or link>.

Do:
1. Create branch <type>/<ID>-<slug> from <base branch>.
2. <Steps, smallest first, naming files and components.>
3. Use existing tokens and components; no raw values. If something is missing, stop and list it.
4. Cover these states: <list>.
5. Run <lint / type-check / test commands>; fix failures.
6. Add one line per change to docs/CHANGELOG.md.
7. Commit with message "<ID>: <summary>" and push the branch.

Do not open a Pull Request. Do not delete files; move unused ones to _ready-to-delete/.
Report back: branch, commit hash, what was not done, anything you assumed.
```

## 5. Close

- Add a `CHANGELOG.md` line: `<date> — Handoff spec for <target> (<path>) — <issue ID>`.
- Add new open questions to `OPEN-QUESTIONS.md`.
- Report: where the spec is, "Proposed" items to review, open questions, and whether a brief was produced.
