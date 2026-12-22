# Context audit: orders-api

**Date:** 2026-01-15
**Score:** 38/100 (Poor)
**Always-loaded context:** ~3,670 tokens across 2 files (estimate)

## Summary

The agent is told to use the wrong package manager and test framework, and to run a typecheck script that doesn't exist, so it will fail or guess on basic tasks. Permissions allow any shell command. Fixing the top four items would take about 15 minutes and remove roughly 60% of always-loaded tokens.

## Scores

| Dimension | Score | Key finding |
|---|---|---|
| Accuracy | 1 | `npm run typecheck` doesn't exist; Jest replaced by Vitest; `src/legacy/` removed |
| Coverage | 1 | Commands present, but no architecture map, gotchas, or workflow |
| Signal density | 1 | 150-line OpenAPI schema and generic advice make up most of CLAUDE.md |
| Consistency | 1 | CLAUDE.md says npm, Cursor rules say pnpm |
| Structure | 2 | Clear headings, but everything lives in one root file |
| Safety | 1 | `Bash(*)` allows every shell command without asking |
| Token cost | 2 | ~3.7k tokens always loaded, most of it removable |

Total: (1/3×20) + (1/3×20) + (1/3×15) + (1/3×15) + (2/3×10) + (1/3×15) + (2/3×5) = 6.7 + 6.7 + 5 + 5 + 6.7 + 5 + 3.3 = 38.4, rounded to 38.

## Prioritized fixes

1. **Replace `Bash(*)` with a specific allow list** (Safety, .claude/settings.json:1)
   Any command, including destructive ones, runs without a prompt.
   **Fix:** allow only what the agent needs, for example `"Bash(pnpm test:*)", "Bash(pnpm lint)", "Bash(pnpm build)", "Bash(git status)", "Bash(git diff:*)"`.

2. **Use pnpm everywhere** (Consistency, CLAUDE.md:3)
   The lock file is `pnpm-lock.yaml` and Cursor rules say pnpm, but CLAUDE.md says npm.
   **Fix:** change install and test commands to `pnpm install` and `pnpm test`.

3. **Remove the typecheck command, or add the script** (Accuracy, CLAUDE.md:5)
   **Fix:** either add `"typecheck": "tsc --noEmit"` to `package.json`, or replace the line with `pnpm exec tsc --noEmit`.

4. **Fix the testing section** (Accuracy, CLAUDE.md:12)
   **Fix:** "Tests use Vitest. Run one file with `pnpm test path/to/file.test.ts`."

5. **Move the OpenAPI schema out of CLAUDE.md** (Signal density, CLAUDE.md:20-170)
   About 2,400 tokens loaded every session for something the agent can read when needed.
   **Fix:** replace it with "API schema: `openapi.yaml`. Read it before changing routes."

6. **Delete the generic guidelines and the legacy section** (Signal density, Accuracy, CLAUDE.md:8-10, 15-16)

7. **Add an architecture map and gotchas** (Coverage)
   **Fix:** a short section listing `src/routes`, `src/services`, `src/db`, and what lives in each, plus required env vars for local runs.

## Context inventory

| File | Loaded | Lines | ~Tokens |
|---|---|---|---|
| CLAUDE.md | always | 212 | 3,410 |
| .cursor/rules/style.mdc | always (Cursor) | 18 | 260 |
| .claude/settings.json | config | 24 | 190 |

## What's working

- CLAUDE.md has clear headings and a commands section near the top.
- Cursor rules are short and specific.

## Not checked

- Whether tests pass. Running them was not needed for the audit and was not requested.
