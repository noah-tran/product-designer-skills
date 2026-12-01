# Decisions

Summary: choices the owner has made. Append-only.
Last updated: 2026-11-20

## D-001 — Primary navigation
- Date: 2026-10-02
- Context: the app has three top-level sections and will add more.
- Options: (a) top bar with tabs (b) left sidebar
- Choice: (b) left sidebar, collapsible to icons.
- Reason: room for more sections; top tabs broke at five items in testing.
- Status: Active

## D-002 — Themes
- Date: 2026-10-02
- Choice: light and dark from the start, via semantic tokens.
- Status: Active

## D-003 — Breakpoints
- Date: 2026-10-15
- Context: responsive work on the Library screen.
- Choice: 360, 768, 1280. Below 768 the sidebar becomes a bottom bar.
- Reason: matches the analytics split of devices.
- Status: Active

## D-004 — Activity list paging
- Date: 2026-11-05
- Choice: numbered pagination, 25 items per page.
- Status: Active
