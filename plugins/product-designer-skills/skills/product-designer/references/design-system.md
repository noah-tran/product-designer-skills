# Design system

Read when: working with tokens, components, variants, theming, or deciding internal versus published.

## Tokens first

- No raw values in official designs or UI code. If a value has no token, propose one (confirm) or use the nearest token and note it.
- Three tiers:
  - **Primitive**: raw scale (`color.blue.500`, `space.4`, `radius.2`). Never used directly in components.
  - **Semantic**: meaning (`color.bg.surface`, `color.text.muted`, `color.border.focus`, `space.inline.md`). Components use these.
  - **Component** (optional): `button.bg.primary`. Only when a component must diverge from semantic tokens.
- Categories to cover: color, typography (family, size, weight, line height), spacing, radius, border width, shadow/elevation, motion (duration, easing), z-index, breakpoints, opacity.
- Naming: lowercase, dot or slash separated, from general to specific; same names in design file and code.
- Record the token list (or a pointer to it) in `DESIGN.md`.

## Light and dark

- Themes swap semantic tokens; components never reference a theme directly.
- Design both from the start. Check contrast in both (`accessibility.md`).
- Watch: shadows (use borders or lighter surfaces in dark), images and illustrations with baked-in backgrounds, pure black and pure white.

## Atomic levels

| Level | Examples | Rule |
|---|---|---|
| Foundations | Tokens, grid, icons, type styles | No layout logic |
| Atoms | Button, input, checkbox, badge, avatar | One job; all states |
| Molecules | Field (label + input + help + error), search bar, menu item | Composed of atoms only |
| Organisms | Header, table, card list, dialog, form section | Composed of molecules and atoms |
| Templates | Page layouts with slots | No real content |
| Pages | Templates with real content | Used for review and handoff |

## Internal versus published

- **Published**: part of the shared library; documented, versioned, used across the product. Changes are large changes (confirm, log, note breaking changes).
- **Internal**: local to one feature or file; may be promoted later. Name or place them so they are visibly internal (e.g. a leading `_` or an "Internal" section).
- Promote internal to published only after reuse in two or more places and a confirmed spec.

## Component spec checklist

- [ ] Purpose and when not to use it.
- [ ] Anatomy (named parts).
- [ ] Props / variants (size, tone, emphasis) with defaults; booleans for optional parts; slots for content.
- [ ] All states (`ux-foundations.md` states matrix) plus focus.
- [ ] Tokens used, per part.
- [ ] Behaviour: keyboard, responsive, overflow, motion.
- [ ] Accessibility: role, name, required ARIA.
- [ ] Content rules: label length, casing.

## New component or variant?

- Same purpose and anatomy, different look: variant.
- Different purpose or anatomy: new component.
- Used once: keep it internal.
- Before creating anything new, search the existing library and `DESIGN.md`. Creating is a "new" change: confirm.

## Drift signals

Detached instances, local overrides of token values, one-off colors, near-duplicate components, naming that differs between design and code. These are `audit` findings.
