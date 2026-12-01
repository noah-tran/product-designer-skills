# Content

Read when: writing UI copy, labels, errors, empty states; choosing the document language.

## Languages

- Reply in the language the user writes in.
- Write project documents in the document language recorded in `CONTEXT.md`. If none is recorded, follow the existing documents; if there are none, ask once and save the answer.
- UI copy follows the product's locale(s), recorded in `CONTEXT.md` or `DESIGN.md`.

## UI writing rules (defaults; `DESIGN.md` overrides)

- [ ] Front-load the meaning; cut filler ("please", "simply", "in order to").
- [ ] Buttons say the action as a verb + object ("Save draft"), not "OK" or "Submit".
- [ ] One term per concept across the product; use the glossary in `IA.md`.
- [ ] Sentence case for UI text unless the project says otherwise.
- [ ] Numbers as digits; consistent date, time and currency formats per locale.
- [ ] Errors: what happened, why if useful, what to do. No blame, no codes alone.
- [ ] Empty states: what goes here, why it is empty, the first action.
- [ ] Confirmations name the object and the consequence ("Delete 3 files? This can't be undone.").
- [ ] Labels short enough to survive +30% localisation expansion.
- [ ] No placeholder text as the only label.
- [ ] Avoid jargon and internal names in user-facing copy.

## Writing rules section in DESIGN.md

Record: voice in three adjectives with a do/don't example each, casing, punctuation, terms to use and avoid, formats for dates and numbers.

## Bulk and long-form copy

Many variations, long articles, or large localisation batches fit another tool better (`tool-routing.md`). Draft the brief; bring the result back for review against these rules.
