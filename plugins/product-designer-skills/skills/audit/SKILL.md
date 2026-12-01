---
name: audit
description: Consistency and drift audit for a product's design. Checks that tokens, components, patterns and copy are used consistently, and that the project documents (CONTEXT, DESIGN, DECISIONS, PLAN, CHANGELOG, OPEN-QUESTIONS) still match the real design file and code. Use when the user asks to audit, check consistency, find drift, check whether docs are up to date, or compare design against code.
---

# audit

Find where things disagree: inside the design, inside the code, between design and code, and between the documents and reality. Report only; change nothing until the user approves fixes.

## 1. Set up

- Restate the scope in one line (issue ID first if there is one). If no scope is given, propose one (e.g. "tokens and components across the app, plus docs drift") and confirm.
- Read `docs/CONTEXT.md` first, then `DESIGN.md`, `DECISIONS.md`, `PLAN.md`, `CHANGELOG.md`, `OPEN-QUESTIONS.md`, `LESSONS.md`, if present. If there are no documents, say so, offer to run `init`, and limit the audit to design and code consistency.
- List the sources you can actually reach (code, design-file tool, browser, git history). Anything unreachable is "Not checked".
- In Claude Code, you may delegate the scanning to the `design-reviewer` subagent if it is available. This skill works the same without it.

## 2. Check consistency

**Tokens**
- Raw values in components where a token exists; near-duplicate values (e.g. two greys 2% apart).
- Tokens defined but unused; tokens used but not defined; light/dark pairs missing.
- Names that differ between design file and code.

**Components**
- Near-duplicate components or one-off copies; detached or locally overridden instances.
- Variants that exist in design but not in code, or the reverse.
- Internal components used outside their feature (candidates for publishing), published ones with no documentation.
- Missing states compared with the states matrix (default, empty, loading, error, disabled, focus, overflow).

**Patterns and content**
- The same task solved in different ways (e.g. three kinds of confirmation dialog).
- Different words for the same concept; casing and format inconsistencies.

## 3. Check documents against reality

| Document | Check |
|---|---|
| `CONTEXT.md` | Stack, commands, links and tools still true; index lists every document |
| `DESIGN.md` | Tokens and components listed match the code and design file |
| `DECISIONS.md` | Active decisions are followed in design and code; replaced ones marked superseded; IDs unique |
| `PLAN.md` | Status matches what was actually done (changelog, git history) |
| `CHANGELOG.md` | Recent commits or design changes without an entry |
| `OPEN-QUESTIONS.md` | Questions already answered elsewhere but still open |
| `LESSONS.md` | Dropped approaches that reappear in the design or code |
| Pointers | Linked locations exist; no second copy has grown locally |

## 4. Report

```
Scope: <what was audited> (<issue ID>)
Sources checked: <list>. Not checked: <list>.

Consistency
| # | Severity | Area | Where | Finding | Suggested fix |

Drift (documents vs reality)
| # | Severity | Document | Says | Reality | Which side to update? |

Summary: <counts by severity; the 3 most important fixes>
Questions: <numbered>
Next: <proposed fix phases>
```

Severity: Blocker (wrong behaviour or broken source of truth), Major (visible inconsistency or misleading doc), Minor (small inconsistency), Polish.

For drift, never assume which side is right. Ask: update the document to match reality, or change the design or code to match the document? Recorded decisions are the default truth; say so when one applies (`per D-012`).

## 5. After the audit

- Fixes run as approved phases. Never delete; archive or move to a "ready to delete" area.
- Log each fix in `CHANGELOG.md`. Record any choice made while resolving drift in `DECISIONS.md`, and any approach dropped in `LESSONS.md`.
- If the user asks to keep the report, save it where `CONTEXT.md` says (or `docs/audits/<date>.md`) and add a changelog line.
