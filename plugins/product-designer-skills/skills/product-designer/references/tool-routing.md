# Tool routing

Read when: deciding whether to advise another tool, and writing that brief.

The skill advises; it never blocks. The user can always say "do it here".

## When to advise

| Task | Advise |
|---|---|
| Images, illustrations, icons, visual assets | ChatGPT (image generation) |
| Long-form content, bulk copy, many copy variations, large localisation batches | Gemini or Grok |
| Any piece revised three times without approval | The tool that best fits the piece |

Advise only when the task clearly fits the other tool, or the revision threshold is reached. Count revisions per piece (one illustration, one headline set), not per session.

## How to advise

Three parts, nothing more:

1. **Reason**: one sentence ("This is the third revision of the hero illustration; an image model will iterate faster.").
2. **Brief**: ready to paste, in a code block. Include goal, audience, constraints (size, format, style, tokens or brand colors from `DESIGN.md`, tone from the writing rules), what was rejected and why, and the output format wanted.
3. **Bring it back**: how to return the result (upload the file here, paste the text, save to the handoff location) and what will happen next (review against the checklist, place in the design).

If `CONTEXT.md` defines a handoff location (a folder, a page), also write the brief there as a file and say where.

## After the advice

- If the user declines, carry on here and do not repeat the advice for that piece in this session.
- If the user accepts, wait for the result; then review it against the relevant checklists and log it in the changelog with its source tool.
- Record a recurring preference (e.g. "always do icons here") in `CONTEXT.md` under tool routing.

## Per-project overrides

`CONTEXT.md` may change the tools, the threshold, or turn routing off. Those settings win over this file.

## Brief template

```
Goal: <what to produce>
Used in: <screen, context, size>
Audience: <who sees it>
Style: <references, palette tokens with values, tone>
Must: <hard constraints>
Avoid: <what was rejected and why>
Output: <format, dimensions, count of variations>
```
