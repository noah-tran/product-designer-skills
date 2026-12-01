# Handoff and QA

Read when: writing a developer spec, briefing a coding agent, or checking a build against the design.

## Developer spec (outline)

1. **Summary**: what, why, issue ID, links to design and PRD requirements (`R-###`).
2. **Layout**: structure per region, grid, spacing tokens, alignment, sizing rules (fixed, fill, hug).
3. **Tokens**: every color, type, space, radius, shadow and motion token used. No raw values.
4. **Components**: each component with props/variants and values; new or changed components flagged; internal vs published.
5. **States**: the full states matrix for the screen and each interactive component.
6. **Breakpoints**: what changes at each size.
7. **Content**: final copy, or the source of truth for copy; truncation and overflow rules.
8. **Edge cases**: empty, long, many, none, error, permissions, offline, slow network, concurrent edits.
9. **Motion**: what animates, trigger, duration and easing tokens, reduced-motion fallback.
10. **Accessibility**: roles, names, focus order, keyboard behaviour, announcements.
11. **Acceptance criteria**: testable statements, one per behaviour; link to `R-###`.
12. **Open questions and "Proposed" items**: listed, not hidden.

Write the spec where `CONTEXT.md` says (issue, wiki, `docs/`); if it is a pointer location, write there only.

## Brief for a coding agent

Address the agent directly. Template:

```
You are implementing <feature> in <repo>. Issue: <ID>.

Read first: docs/CONTEXT.md, docs/DESIGN.md, <spec link>.

Do:
1. Create branch <type>/<ID>-<slug> from <base>.
2. <Steps, smallest first. Name files and components.>
3. Use existing tokens and components; no raw values. If something is missing, stop and list it.
4. Cover these states: <list>.
5. Check: <commands to lint, type-check, test, run>; fix failures.
6. Update docs/CHANGELOG.md with one line per change.
7. Commit with message "<ID>: <summary>" and push the branch.

Do not open a Pull Request. Do not delete files; move unused ones to _ready-to-delete/.
Report: branch name, commit hash, what was not done, anything you assumed.
```

## QA against the design

- [ ] Layout and spacing match tokens at each breakpoint.
- [ ] Every state in the matrix exists and matches.
- [ ] Copy matches the source of truth.
- [ ] Light and dark both correct.
- [ ] Keyboard and screen reader path work (`accessibility.md`).
- [ ] Motion and reduced motion.
- [ ] Edge cases from the spec.
- [ ] No raw values or one-off components introduced.

Report findings with severity (`ux-foundations.md`), each with where, expected, actual. Log the QA pass in the changelog.
