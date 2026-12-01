# Changelog

Summary: every change to this repo, newest first. Release notes for users live in the root `CHANGELOG.md`.

## 2026-12-02
- Release 0.1.1: merged docs and init fixes into main, tagged v0.1.1, GitHub release with claude.ai zips.
- init: existing equivalents (root CHANGELOG, ADRs, specs, research) default to pointers; non-routed products get a surface map in IA.md; sections that do not fit say "Not applicable". Found while testing init on a scratch copy of a browser-extension repo.
- Phase 4: evals (6/6 pass, see evals/RESULTS.md); first commit a0a2dd3 pushed to main of public repo noah-tran/product-designer-skills; plugin installed from local folder and from GitHub; install.mjs verified for Codex (~/.agents/skills) and Antigravity (~/.gemini/config/skills); README records verified directories and how to call init.
- Added MIT `LICENSE`, `license` in plugin.json; recorded D-007, resolved Q-001.
- Phase 3: `plugin.json`, `marketplace.json`, `scripts/install.mjs`, `README.md`, root `CHANGELOG.md`, `.gitignore`. `claude plugin validate` passes for both manifests; `install.mjs check`, dry-run install and zip build pass.
- Phase 2: 12 document templates (`product-designer/assets/`, copied to `init/assets/`), skills `init`, `critique`, `audit`, `handoff` (+ `assets/SPEC.md`), subagent `design-reviewer`, Codex policy file `init/agents/openai.yaml`.
- Phase 1: core skill `product-designer` (SKILL.md) and 12 references added.
- Recorded D-001 to D-006 and Q-001 from the owner's answers to the plan.
