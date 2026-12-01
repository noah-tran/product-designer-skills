---
name: init
description: Set up the standard product design documents for a project (docs/CONTEXT.md, PLAN, DESIGN, CHANGELOG, DECISIONS, LESSONS, OPEN-QUESTIONS, and PRD/IA when there is content). Scans the project, creates only missing files from templates, marks inferred content "Proposed", drafts a minimal DESIGN.md from existing code, and lists what needs the user's answers. Run only when the user explicitly asks to initialise or set up design docs.
disable-model-invocation: true
---

# init

Create the project's design document set without guessing and without overwriting anything. Templates are in `assets/` next to this file.

## Rules for this command

- Never overwrite or delete an existing file. Existing equivalents (a design doc, a decisions log, a wiki) become pointers, after asking.
- Everything inferred from the project is labelled "Proposed". Facts the user confirms lose the label.
- Ask before creating files; the proposal is one list the user can approve at once.
- Without file access in this session, output the files' content for the user to save and say nothing was written.
- Do not commit. Report the changed files and leave committing to the user.

## Step 1 — Scan (read only)

Look for, and note the path of each finding:

| Area | Where to look |
|---|---|
| Existing docs | `docs/`, `AGENTS.md`, `CLAUDE.md`, `README*`, `CONTRIBUTING*`, any `DESIGN*`, `DECISIONS*`, `ADR*`, `CHANGELOG*` |
| Stack | `package.json`, lockfiles, `pyproject.toml`, `Gemfile`, `go.mod`, framework config files |
| Styling and tokens | Tailwind / theme config, CSS custom properties, token JSON, `theme.*`, global CSS |
| Components | `components/`, `ui/`, design-system packages, story files |
| Structure | routes, pages, screens, navigation config |
| Links | design-file links, issue tracker links, deploy URLs in docs and config |
| Conventions | branch name, issue key pattern in recent commit messages, commit style |
| Run and checks | scripts for dev, build, lint, test |
| Language | language of existing docs, comments and UI strings; locale files |

## Step 2 — Propose and ask

Reply with:

1. **Found**: a short table of what the scan found.
2. **Will create**: each file from the list below with one line on what it will contain; existing equivalents and whether to point to them.
3. **Will add**: the line in `AGENTS.md` (create `AGENTS.md` if missing) — `Design and product context: read docs/CONTEXT.md first.`
4. **Questions** (numbered, each with a recommended default):
   - Document language: default is the project's existing language (state which one you detected).
   - Source of truth for design (design file, code, or docs) and its link.
   - Issue tracker and key format, if not detected.
   - Tool routing: keep defaults (images to ChatGPT, bulk copy to Gemini or Grok, advise after 3 revisions) or override; handoff location for briefs.
   - Anything the scan could not determine that the core documents need.

Then stop and wait.

## Step 3 — Create

After approval, copy templates from `assets/` into `docs/` and fill them:

| File | Create | Fill with |
|---|---|---|
| `CONTEXT.md` | Always | Scan results and answers; document index |
| `PLAN.md` | Always | Current work if known, else an empty Phase 1 |
| `DESIGN.md` | Always | Existing system, or a draft from code (Step 4) |
| `CHANGELOG.md` | Always | First entry: this init |
| `DECISIONS.md` | Always | Choices made in Step 2 answers |
| `LESSONS.md` | Always | Header only |
| `OPEN-QUESTIONS.md` | Always | Every unanswered question |
| `PRD.md` | If there is content to propose, or asked | Proposed, from README and code |
| `IA.md` | If routes or navigation exist, or asked | Proposed site map and glossary from routes and UI strings |
| `RESEARCH.md`, `FLOWS.md`, `METRICS.md` | Only when asked | — |

Replace template placeholders; remove rows that do not apply. Set `Last updated` to today. Keep headings and ID formats as in the templates.

## Step 4 — Minimal DESIGN.md when there is no design system

- Tokens: list the CSS custom properties or theme values that exist. If there are none, collect the most frequent literal colors, font sizes, spacing and radii from styles, and propose semantic token names for them.
- Themes: note whether dark mode exists and how it is switched.
- Components: list shared components with their path and visible variants; mark each internal or published (Proposed).
- UI rules and writing rules: only what is visibly consistent in the code; everything else stays as an open question.
- Mark the whole section "Proposed — drafted from code on <date>".

## Step 5 — Record and report

- Write answers: choices to `DECISIONS.md`, facts to `CONTEXT.md`, remaining unknowns to `OPEN-QUESTIONS.md`.
- Add one `CHANGELOG.md` line: `<date> — Initialised design documents (init).`
- Report: files created (paths), pointers added, items marked "Proposed" that need review, open questions, and that nothing was committed.

## Running again

If documents exist, create only the missing ones and offer to fill empty sections. Never reset IDs or rewrite entries.

## Templates

`assets/CONTEXT.md`, `PLAN.md`, `PRD.md`, `IA.md`, `DESIGN.md`, `CHANGELOG.md`, `DECISIONS.md`, `LESSONS.md`, `OPEN-QUESTIONS.md`, `RESEARCH.md`, `FLOWS.md`, `METRICS.md`.
