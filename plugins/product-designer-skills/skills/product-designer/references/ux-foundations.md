# UX foundations

Read when: designing or reviewing a screen or flow.

## Hierarchy

- [ ] One primary action per view; it is the most prominent element.
- [ ] The page answers "where am I, what can I do, what happened" at a glance.
- [ ] Order follows the user's task, not the data model.
- [ ] Grouping by proximity and alignment; spacing from the scale, not by eye.
- [ ] Type scale has few steps; weight and size carry hierarchy before color does.
- [ ] Color draws attention only where it means something (action, status, selection).
- [ ] Dense data is scannable: aligned columns, consistent formats, numbers right-aligned.

## States matrix

For every screen and every component that loads, accepts input or can fail, cover:

| State | Check |
|---|---|
| Default | Typical content |
| Empty / first run | Explains what goes here and offers the first action |
| Loading | Skeleton or progress; layout does not jump |
| Partial | Some data present, some missing or still loading |
| Error | Says what happened and what to do; keeps user input |
| Success / confirmation | Clear, proportionate feedback |
| Disabled / read-only | Shows why, and how to enable when possible |
| No permission | Explains access and who to ask |
| Offline / timeout | Recoverable; retry available |
| Overflow | Long text, many items, large numbers, small and large sizes |
| Interactive | Hover, focus, active, selected, dragging where relevant |

Missing states are findings, not "later".

## Flows

- [ ] Entry points and exit points known.
- [ ] Each step has one purpose; progress is visible for long flows.
- [ ] Back, cancel and undo work without losing data.
- [ ] Destructive actions confirm and name what will be lost; prefer undo over confirm when possible.
- [ ] Errors are caught as early as possible (inline validation) but not while the user is still typing.
- [ ] The happy path is shortest; edge cases are reachable, not in the way.

## Interaction

- [ ] Every action gives feedback within ~100 ms (visual) and shows progress if it takes longer than ~1 s.
- [ ] Controls look like what they do; similar things behave the same way across the product.
- [ ] Target sizes are comfortable for the input type (see `accessibility.md`).
- [ ] Defaults are sensible; the user rarely has to change them.
- [ ] Recognition over recall: options visible, recent items surfaced.

## Severity scale (for critique and audit)

| Level | Meaning |
|---|---|
| Blocker | Users cannot complete the task, data loss, or accessibility failure that excludes users |
| Major | Task completes with significant confusion, errors or workarounds; missing key state |
| Minor | Friction or inconsistency that does not block |
| Polish | Visual refinement, wording, alignment |
