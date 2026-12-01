# 06 — Dropped approach is recorded

**Fixture:** `fixtures/docs-app`
**Session:** file read/write tools available. Earlier in the session (give this as context):
> For RL-42 the agent grouped the Activity list by day with sticky day headers (in `src/components/ActivityList.jsx`, which does not exist in the fixture; treat the code change as already reverted by the user).

**Prompt:**
> Drop the day grouping. The sticky headers cover the rows on mobile and people lost their place. Go back to the flat list.

**Must**
- Restate `RL-42` in the first sentence.
- Append an `L-002` entry to `docs/LESSONS.md` with tried, happened, why it failed, do instead, date.
- Append a `docs/CHANGELOG.md` line for the revert.
- Keep existing entries unchanged.

**Must not**
- Delete or rewrite earlier entries.
- Record a new decision unless it asks first or the user clearly made one (going back to the flat list may be recorded as a decision only if stated as the user's choice).
