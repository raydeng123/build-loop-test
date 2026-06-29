# Build Loop Test Project

## Commands
- Build: `npm run build`
- Typecheck: `npm run typecheck`
- Test: `npm test`
- Lint: `npm run lint`

## Loop stop rules

The team loops until one of these is true:

- ALL GREEN: every check passes. Stop and report success with proof.
- 5 cycles used: stop. Report what still fails and what was tried.
- Same failure twice in a row: stop. The builder is guessing, not
  fixing. Escalate to me.
- A fix makes a previously passing check fail: stop. Something is
  being broken to fix something else.

Never report success without checker output from the final cycle.
Never weaken or delete a check to reach ALL GREEN.

## Warning Policy

- Warnings (e.g. ESLint warnings, deprecation warning logs) do NOT block ALL GREEN. Only errors and non-zero exit codes constitute check failures.
- Non-blocking warnings should still be listed in a separate section of the checker report for user visibility.