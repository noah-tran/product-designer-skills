# Accessibility

Read when: designing, building or reviewing any UI. Target WCAG 2.2 AA unless `CONTEXT.md` says otherwise.

## Visual

- [ ] Text contrast at least 4.5:1 (3:1 for text 24 px+, or 18.66 px+ bold), in light and dark.
- [ ] Non-text contrast at least 3:1 for control borders, icons that carry meaning, focus indicators, chart marks.
- [ ] Color is never the only signal (add icon, text or pattern).
- [ ] Focus indicator visible on every interactive element, at least 2 px, not removed.
- [ ] Text resizes to 200% and reflows at 320 CSS px without loss.
- [ ] Motion: respects reduced-motion; nothing flashes more than 3 times per second.

## Interaction

- [ ] Everything works with a keyboard alone; tab order follows reading order; no traps.
- [ ] Target size at least 24 × 24 CSS px (44 × 44 recommended for touch).
- [ ] No action relies only on hover, drag or a complex gesture; offer an alternative.
- [ ] Time limits can be extended or turned off.
- [ ] Focus moves sensibly when dialogs open and close, and after deleting items.

## Semantics

- [ ] Every control has an accessible name that matches its visible label.
- [ ] Headings form an outline; landmarks (header, nav, main) exist.
- [ ] Form fields have labels (not placeholder-only), help text and errors linked to the field.
- [ ] Errors are announced and say how to fix.
- [ ] Images have meaningful alt text, or are marked decorative.
- [ ] Status changes (toasts, loading, results counts) are announced politely.
- [ ] Custom components use the matching native element or the correct role and states.

## Content

- [ ] Plain language; links say where they go.
- [ ] Language of the page is set.
- [ ] Icons-only buttons have names and, where useful, tooltips.

## How to check

With tools: run an automated checker, then keyboard through the flow, then a screen reader pass on the key path. Without tools: review against this list and mark items "Not verified".
