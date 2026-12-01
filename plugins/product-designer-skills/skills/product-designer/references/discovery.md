# Discovery

Read when: a request is vague, a new feature or product starts, or the problem is unclear.

Keep it short. The goal is enough clarity to design, recorded where the next session will find it.

## Frame the problem (ask what the record does not answer)

- Who is this for? Which user type, in what situation?
- What are they trying to get done? What do they do today instead?
- What goes wrong today, and how do we know (evidence, not opinion)?
- What does success look like? Which metric moves, and by how much?
- What is out of scope (non-goals)?
- Constraints: deadline, platform, tech, legal, existing components that must be reused.
- Who decides, and who must review?

Record answers: facts to `CONTEXT.md` or `PRD.md`, choices to `DECISIONS.md`, gaps to `OPEN-QUESTIONS.md`.

## Draft the PRD (Proposed)

- Problem statement in two sentences.
- Primary user and job.
- Goals with metrics; non-goals.
- Requirements as `R-###`, each testable.
- Acceptance criteria per requirement (given / when / then is fine).
- Mark every inferred line "Proposed".

## Evidence check

- Label each claim: observed (data, research, support tickets), reported (stakeholder said), or assumed.
- Assumptions that drive the design become open questions or quick tests.
- Put sources in `RESEARCH.md` when there are more than a few.

## Scope the first slice

- Smallest version that delivers the job end to end.
- List what is deferred and why (goes to `PLAN.md`).

## Before designing

- [ ] Problem, user and success metric agreed (or marked "Proposed" and asked).
- [ ] Non-goals listed.
- [ ] Open questions that block layout are answered.
- [ ] Related decisions and lessons read.
