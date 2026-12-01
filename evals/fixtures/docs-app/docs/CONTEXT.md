# Context

Summary: entry point for product and design work on Reading List. Read this first, then DECISIONS, LESSONS and OPEN-QUESTIONS.
Last updated: 2026-11-20

## Product
- What it is: a web app to save articles and track reading.
- Who it is for: people who read a lot online.
- Stage: beta

## Working agreements
- Document language: English
- Source of truth for design: code (this repo)
- Issue tracker: GitHub Issues; key format: RL-123
- Default branch: main; work branches: feat/RL-123-slug
- Accessibility target: WCAG 2.2 AA

## Stack and tools
- Frontend: React, Vite, Tailwind CSS with CSS custom properties for tokens
- Tokens live in: src/styles/tokens.css
- Run / preview: `npm run dev`

## Tool routing
- Images, illustrations, icons: ChatGPT
- Long-form or bulk copy: Gemini
- Revision threshold: 3
- Handoff location for briefs: docs/briefs/

## Document index
| File | Location |
|---|---|
| PLAN.md | docs/PLAN.md |
| DESIGN.md | docs/DESIGN.md |
| CHANGELOG.md | docs/CHANGELOG.md |
| DECISIONS.md | docs/DECISIONS.md |
| LESSONS.md | docs/LESSONS.md |
| OPEN-QUESTIONS.md | docs/OPEN-QUESTIONS.md |
