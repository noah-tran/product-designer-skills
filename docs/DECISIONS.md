# Decisions

Summary: choices the owner has made for this repo. Append-only. A replaced decision is marked "Superseded by D-xxx", never removed.

## D-001 — GitHub account
- Date: 2026-12-02
- Context: two GitHub accounts are signed in on the build machine. One of them carries an employer name, which this repo must not contain.
- Options: (a) the account that carries the employer name, (b) the personal account `noah-tran`.
- Choice: (b) `noah-tran`. Repo: `noah-tran/product-designer-skills`.
- Reason: keeps the repo independent and free of employer names.
- Status: Active. Visibility and licence: see D-007.

## D-002 — Local working folder
- Date: 2026-12-02
- Choice: `D:\code\product-designer-skills`.
- Status: Active.

## D-003 — Project document location
- Date: 2026-12-02
- Choice: standard documents live in `docs/` at the project root, uppercase file names, one line in `AGENTS.md` pointing to `docs/CONTEXT.md`.
- Status: Active.

## D-004 — Tool-routing threshold
- Date: 2026-12-02
- Choice: advise another tool after three revisions of the same piece without approval.
- Status: Active.

## D-005 — Document language in projects
- Date: 2026-12-02
- Choice: follow the project's existing language; ask once during `init` and save the answer in `CONTEXT.md`.
- Status: Active.

## D-006 — Plugin name
- Date: 2026-12-02
- Choice: keep `product-designer-skills`; commands read `/product-designer-skills:init`.
- Status: Active.

## D-007 — Visibility and licence
- Date: 2026-12-02
- Context: Q-001; needed before creating the remote.
- Options: public or private; if public, MIT, Apache-2.0 or no licence.
- Choice: public, MIT.
- Reason: anyone can install from the marketplace; MIT is short and permissive.
- Status: Active.
