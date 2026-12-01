# product-designer-skills

A senior product designer's way of working, packaged as agent skills. Every session, in any project, follows the same protocol: read the project's design documents first, ask instead of guessing, record every answer, confirm new or large changes, work in approved phases, never delete, and log every change.

The value is the working protocol and the document system. Design theory is kept to short checklists.

Works with Claude Code (as a plugin), Codex, Antigravity, and claude.ai (as uploaded skills).

## What is inside

| Skill | Invoked | What it does |
|---|---|---|
| `product-designer` | Automatically, for any design work | The always-on rules, the document system, and 12 references (protocol, docs, discovery, UX, design system, responsive, accessibility, content, handoff and QA, design files, UI code, tool routing) |
| `init` | By the user only | Scans a project, creates missing documents from templates, marks inferred content "Proposed", lists questions |
| `critique` | On request | Reviews a screen, flow or diff: hierarchy, states, accessibility, content, responsive, with severity |
| `audit` | On request | Consistency and drift between documents, design and code |
| `handoff` | On request | Developer spec and an optional brief for a coding agent (ends at commit + push) |

Claude Code also gets `design-reviewer`, a read-only subagent that `critique` and `audit` may delegate to. Each skill works on its own when copied alone.

## The documents

`init` creates these in `docs/` at the project root, plus one line in `AGENTS.md` pointing to `docs/CONTEXT.md`:

| File | Purpose |
|---|---|
| `CONTEXT.md` | Entry point: stack, tools, links, source of truth, tool routing, index |
| `PLAN.md` | Phases, status, current and next work |
| `PRD.md` | Problem, users, goals, metrics, requirements, acceptance criteria (proposed only) |
| `IA.md` | Site map, navigation, object model, glossary (proposed only) |
| `DESIGN.md` | Tokens, components, UI and writing rules |
| `CHANGELOG.md` | Every change, dated, with issue ID or commit |
| `DECISIONS.md` | Choices made (`D-###`), append-only, superseded never removed |
| `LESSONS.md` | Dropped approaches (`L-###`) and what to do instead |
| `OPEN-QUESTIONS.md` | Undecided items (`Q-###`) |
| `RESEARCH.md`, `FLOWS.md`, `METRICS.md` | Created on demand |

## Install

### Claude Code

```sh
claude plugin marketplace add noah-tran/product-designer-skills
claude plugin install product-designer-skills@product-designer-skills
```

Or inside a session: `/plugin marketplace add noah-tran/product-designer-skills`, then `/plugin install product-designer-skills@product-designer-skills`.

Commands: `/product-designer-skills:init`, `/product-designer-skills:critique`, `/product-designer-skills:audit`, `/product-designer-skills:handoff`.

Update:

```sh
claude plugin marketplace update product-designer-skills
claude plugin update product-designer-skills@product-designer-skills
```

### Codex and Antigravity

Needs Node 18 or later. No dependencies.

```sh
git clone https://github.com/noah-tran/product-designer-skills.git
cd product-designer-skills
node scripts/install.mjs install codex         # or: antigravity, all
```

The script checks the repo, copies the five skill folders into the agent's global skills directory, and verifies every file. If a skill folder already exists and differs, it is moved to `~/.product-designer-skills/backups/` first; nothing is deleted. Use `--dry-run` to preview, `--dir <path>` to install elsewhere, and `node scripts/install.mjs where` to see the target directories.

Then confirm in the agent itself:
- Codex: start `codex`, run `/skills`.
- Antigravity: CLI `/skills reload` then `/skills`; app: Customizations > Installed.

Update: `git pull`, then run the same install command again.

Remove: `node scripts/install.mjs uninstall codex` (moves the folders to the backups directory).

### claude.ai

```sh
node scripts/install.mjs zip
```

This writes one zip per skill to `dist/claude-ai/`. Upload each in the Skills section of claude.ai settings. claude.ai accepts fewer frontmatter fields, so the zips drop `disable-model-invocation`; there, `init` relies on its description to run only when asked. The subagent is not included.

## Verified directories

| Agent | Global skills directory |
|---|---|
| Codex | `~/.agents/skills` |
| Antigravity | `~/.gemini/config/skills` |

Verified on Windows with Codex CLI 0.172.0 and the Antigravity CLI (2026-12-02): after `install`, each agent listed the skills from these directories. If an agent version reads another directory, use `--dir` or the `PDS_CODEX_DIR` / `PDS_ANTIGRAVITY_DIR` environment variables.

`init` is user-invoked only, so agents do not pick it up on their own and it may not appear in a model's own list of skills:
- Codex: type `$init` (or pick it from `/skills`).
- Antigravity: type `/init`, or find it in `/skills`.
- Claude Code: `/product-designer-skills:init`.

## Repository layout

```
.claude-plugin/marketplace.json        marketplace (one plugin)
plugins/product-designer-skills/
  .claude-plugin/plugin.json           plugin manifest
  skills/<skill>/SKILL.md              the five skills, with references/ and assets/
  agents/design-reviewer.md            read-only subagent (Claude Code)
scripts/install.mjs                    check, install, uninstall, zip
evals/                                 behaviour tests as prompts with expected results
docs/                                  this repo's own design documents
```

Run `node scripts/install.mjs check` after editing. It validates the manifests and frontmatter, checks that every linked reference exists, and checks that `init/assets` still matches `product-designer/assets`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE).
