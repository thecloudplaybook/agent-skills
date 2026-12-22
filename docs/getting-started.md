# Getting started

## 1. Install

For Claude Code:

```bash
claude plugin marketplace add thecloudplaybook/agent-skills
claude plugin install thecloudplaybook-skills@thecloudplaybook
```

Other agents and options: [installation.md](./installation.md).

## 2. Find the right skill

Run `/ask-cloud-playbook` and describe what you're working on. It points you to a skill.

## 3. Run your first skill

A good first run is `/context-audit` from the root of a repo you work in with coding agents. It is read-only, takes a few minutes, and gives you a scored report with concrete fixes for your CLAUDE.md, AGENTS.md, and other context files.

## How skills behave

- **User-invoked** skills (most reviews and audits) run only when you type them.
- **Model-invoked** skills may also be picked up by the agent when your request fits, for example asking for a spec.
- Skills ask before changing files or running anything with side effects.

## Next steps

- Browse the categories in the [README](../README.md).
- Each skill has a page in [docs/skills/](./skills/).
- Something not working? See [troubleshooting.md](./troubleshooting.md).
