---
description: Run the builder and checker in a loop until all checks pass
argument-hint: <task>
allowed-tools: Read, Grep, Glob, Bash, Task, Agent
model: opus
---

Run this task as a loop: $ARGUMENTS

## Procedure

1. **Brief**: Write a one-line brief — goal, files in scope, definition of done.

2. **Scope check**: Before starting, assess whether the task is achievable
   in ≤5 build-fix cycles. If clearly too large (e.g. touches many modules,
   requires architectural changes, or spans multiple unrelated systems),
   warn the user and ask whether to proceed or break the task down first.

3. **Dispatch the builder** to implement the task.

4. **Dispatch the checker** to run all checks.
   - If this is cycle 2+, include the previous cycle's checker errors in
     the checker prompt so it can produce a DELTA section.

5. **Evaluate the checker report** against the stop conditions in CLAUDE.md:

   - **ALL GREEN** → stop. Show the final report (see output format below).
   - **Same errors as previous cycle** → stop. The builder is stuck.
     Show what was tried and escalate to the user.
   - **A previously-passing check now fails** → stop. A regression was
     introduced. Show the regression and escalate to the user.
   - **5 cycles reached** → stop. Show what still fails and what was tried.

6. **If none of the stop conditions are met**: send the failures to the
   builder to fix, then go back to step 4.

## Context-passing rules (cycle 2+)

When sending failures back to the builder, always include:
- The **exact checker output** — every error line, verbatim.
- A **cycle history summary**: which errors were fixed, which persist,
  and what approaches were already tried, so the builder does not
  repeat a failed strategy.

## Final output format

On completion — whether success or failure — show:

```
## Result: <ALL GREEN | STUCK | REGRESSION | MAX CYCLES>

**Cycles used**: N / 5
**Files modified**: list of changed files
**Checker output (final cycle)**:
<paste last checker report here>

**Verdict**: <one-line summary of outcome>
```

Track the cycle count out loud at the start of each cycle.
Stop conditions are in CLAUDE.md. Follow them exactly.
