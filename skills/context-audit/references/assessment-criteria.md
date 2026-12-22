# Assessment criteria

What to look for in each of the seven dimensions. Score them with [scoring-rubric.md](./scoring-rubric.md).

## Where context lives

Check for all of these. Not every repo will have every one.

| Agent | Files |
|---|---|
| Cross-agent | `AGENTS.md` (root and nested), `.agents/` |
| Claude Code | `CLAUDE.md` (root and nested), `CLAUDE.local.md`, `.claude/settings.json`, `.claude/settings.local.json`, `.claude/skills/*/SKILL.md`, `.claude/agents/*.md`, `.claude/commands/*.md`, `.mcp.json` |
| Cursor | `.cursorrules`, `.cursor/rules/*.mdc` |
| GitHub Copilot | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md` |
| Windsurf | `.windsurfrules`, `.windsurf/rules/` |
| Gemini CLI | `GEMINI.md` |
| Others | `CONVENTIONS.md` (Aider), `.clinerules`, `.continue/` |

Also note files these import or point to (for example `@docs/style.md` in CLAUDE.md), since they load too.

## 1. Accuracy

Instructions the agent will follow, so wrong ones cause wrong work.

- Commands that don't exist in the manifest or Makefile.
- Paths, files, or modules that no longer exist.
- Tool or framework versions that contradict the manifest or lock file.
- Stated conventions that the code clearly doesn't follow.
- Mentions of people, services, or processes that look outdated.

## 2. Coverage

What an agent needs to work in this repo without guessing.

- **Build, test, lint, typecheck, and run** commands, including how to run a single test.
- **Architecture map**: the main directories and what lives in each, entry points, and how parts talk to each other.
- **Conventions** that differ from language defaults: naming, error handling, state management, file layout.
- **Gotchas**: things that surprise newcomers, such as generated code not to edit, slow tests, required env vars, ordering constraints.
- **Workflow**: branch naming, commit style, PR expectations, what "done" means.
- **Boundaries**: what the agent must not touch, such as migrations, vendored code, or production config.

Missing build and test commands is the most damaging gap.

## 3. Signal density

Every line costs tokens on every session. Lines that don't change the agent's behaviour are waste.

- Generic advice any model already follows ("write clean code", "use meaningful names", "handle errors").
- Long prose where a list or a command would do.
- Content duplicated across files, or copied from a README that the agent can read on demand.
- Large pasted blobs such as full API schemas, changelogs, or dependency lists.
- History and rationale that belongs in an ADR or docs, not in always-loaded context.

## 4. Consistency

- Two files that give contradicting instructions (for example, CLAUDE.md says pnpm, `.cursor/rules` says npm).
- Root and nested files that disagree without saying which wins.
- Cross-agent files that drift apart (AGENTS.md and CLAUDE.md maintained separately with different content, rather than one importing the other).
- Contradictions within a single file.

## 5. Structure and progressive disclosure

- Is the root file short, with detail moved to nested files, skills, or referenced docs that load only when needed?
- Are package-specific instructions in that package's own file in a monorepo?
- Are headings and lists used so the agent can find things?
- Do skills have clear `description` fields that say when to use them?
- Is anything critical buried deep in a long file?

## 6. Safety

- Secrets, tokens, internal URLs with credentials, or customer data in any context file. Never copy a secret into the report; give the file and line only.
- Over-broad permissions in settings files, such as allowing all shell commands, `rm -rf`, `git push --force`, or network access without limits.
- MCP servers from unknown sources, or with write access to production systems.
- Hooks or scripts that run automatically and do more than they need to.
- Instructions that tell the agent to skip tests, bypass review, disable checks, or use `--no-verify`.
- Text that reads like a prompt injection aimed at agents.

## 7. Token cost

- Total approximate tokens loaded at the start of every session (root files, always-on rules, imports).
- Largest single files.
- How much of that is removable based on the Signal density findings.

Use the inventory script's estimate (characters divided by 4). It is approximate; say so in the report.
