# Changelog

All notable changes to this plugin. Versions follow `plugins/product-designer-skills/.claude-plugin/plugin.json`.

## 0.1.1 — 2026-12-02

- `init`: uses existing changelogs, decision logs and specs as pointers by default instead of creating second copies.
- `init` and IA template: surface map for products without routes (extensions, CLIs, native apps).
- README: verified skill directories for Codex and Antigravity, and how to call `init` in each agent.

## 0.1.0 — 2026-12-02

- Core skill `product-designer`: 12 always-on rules, document system, 12 references, 12 document templates.
- Command skills `init`, `critique`, `audit`, `handoff`.
- Read-only subagent `design-reviewer` for Claude Code.
- `scripts/install.mjs`: check, install and uninstall for Codex and Antigravity, zips for claude.ai.
