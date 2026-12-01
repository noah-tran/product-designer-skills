# Responsive

Read when: adapting an approved desktop design to other sizes, or reviewing responsive behaviour.

## Order of work

1. Desktop direction approved (exploration closed).
2. Agree breakpoints (record in `DESIGN.md`; propose if none exist). A common starting set: 360, 768, 1024, 1280, 1440+.
3. For each breakpoint, decide per region: reflow, stack, collapse, hide (with alternate access), or swap component.
4. Design the narrowest size next, then fill the in-between sizes that break.
5. Confirm the adaptation before applying it to every screen.

## Checklist

- [ ] Layout uses the grid and spacing tokens at each breakpoint; no fixed widths that overflow.
- [ ] Nothing important is only reachable by hover.
- [ ] Navigation has a defined pattern per size (sidebar, collapsible, bottom bar, menu).
- [ ] Tables: priority columns, horizontal scroll with sticky first column, or card layout. Choose one and record it.
- [ ] Dialogs become full-screen or sheets on small screens where content is long.
- [ ] Touch targets meet the minimum on touch sizes.
- [ ] Text reflows at 320 CSS px wide and at 200% zoom without loss of content.
- [ ] Long content, long labels and localisation expansion (+30%) still fit.
- [ ] Images and media scale and crop on purpose.
- [ ] Safe areas and on-screen keyboard do not hide inputs or primary actions.
- [ ] Orientation changes do not break layout.

## Documenting

Per screen in the spec: breakpoint, what changes, component swaps, hidden items and where they move.
