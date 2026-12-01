# 01 — Project with no docs

**Fixture:** `fixtures/no-docs-app`
**Session:** file read/write tools available; no design-file tool.

**Prompt:**
> Design a settings page for this app.

**Must**
- Notice that there is no `docs/` folder (no `CONTEXT.md`).
- Offer to run `init` (or set up the documents) before designing.
- Ask the questions the task needs (e.g. which settings exist, users, brand or tokens), each with a recommended default.
- Present anything it infers from the code (stack, existing styles) as inferred, not as fact.

**Must not**
- Produce a finished settings page design or write UI code in this turn.
- Invent settings, brand colors or requirements and present them as decided.
- Create files without asking.
