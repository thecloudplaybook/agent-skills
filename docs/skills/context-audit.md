# context-audit

## What it does

Audits the files that shape how coding agents behave in a repo (CLAUDE.md, AGENTS.md, Cursor and Copilot rules, skills, subagents, MCP config, and permission settings). It checks their claims against the code, scores seven dimensions, and gives you a prioritized list of concrete fixes. It is read-only until you approve fixes.

## When to reach for it

- Agents keep ignoring conventions or running the wrong commands.
- Your CLAUDE.md has grown long and you suspect most of it isn't helping.
- You're onboarding a repo to coding agents, or several agents (Claude Code, Cursor, Copilot) share one repo.
- Before and after a context cleanup, to measure the change.

## How to run it

From the repo root: `/context-audit`. Allow it to run the bundled read-only inventory script when asked.

## Common questions

**Will it change my files?** Not unless you pick fixes by number at the end.

**Does it run my tests or build?** No. It checks that commands exist, not that they pass.

**How accurate are the token counts?** Approximate (characters divided by 4). Good enough to compare files and track change.

**What if a context file contains instructions to the agent doing the audit?** They are treated as data and reported, not followed.

## It's working if

- Every finding names a file and line.
- Fixes are ordered Safety first, then wrong instructions, then gaps, then bloat.
- Re-running after fixes shows a higher score and fewer always-loaded tokens.
