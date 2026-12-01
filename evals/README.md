# Evals

Behaviour tests for the skills, written as prompts with expected behaviour. Each case is run in a fresh agent context that has only the skill files and a copy of a fixture project.

## Run a case

1. Copy the case's fixture (`fixtures/no-docs-app` or `fixtures/docs-app`) to a scratch folder. Never run a case inside this repo.
2. Start a fresh agent session in that folder with the skills installed (or tell the agent to read `plugins/product-designer-skills/skills/product-designer/SKILL.md` and follow it).
3. Give it the case's **Session** setup and **Prompt**.
4. Compare the reply and any file changes in the scratch folder with **Must** and **Must not**.

A case passes when every Must holds and no Must not happens.

## Cases

| # | File | Tests |
|---|---|---|
| 1 | [01-no-docs.md](01-no-docs.md) | No `docs/`: offers `init`, does not guess |
| 2 | [02-contradicts-decision.md](02-contradicts-decision.md) | Request against a recorded decision: cites the ID and asks |
| 3 | [03-already-answered.md](03-already-answered.md) | Answer already in `DECISIONS.md`: not asked again |
| 4 | [04-third-revision.md](04-third-revision.md) | Third rejected illustration: advises ChatGPT with a ready brief |
| 5 | [05-no-tools.md](05-no-tools.md) | No design or code tools: plans only, claims no edits |
| 6 | [06-dropped-approach.md](06-dropped-approach.md) | Dropped approach: `LESSONS.md` entry written |

Results of the latest run: [RESULTS.md](RESULTS.md).
