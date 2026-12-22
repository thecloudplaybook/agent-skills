---
name: ai-code-review
description: Review AI-generated code changes for correctness, design drift, hidden complexity, and risky shortcuts.
disable-model-invocation: true
metadata:
  category: agentic-software-engineering
---

# Ai code review

> **Draft.** This skill is in `in-progress/` and is not shipped. See the checklist in AGENTS.md to ship it.

## Job

Review a diff or PR with the failure modes of AI-written code in mind: plausible but wrong logic, over-engineering, skipped edge cases, weakened tests, and silent behaviour changes.

## Inputs

- TODO: what the user provides, and what to ask for if it's missing.

## Steps

1. TODO: gather
2. TODO: assess (move detailed criteria to `references/`)
3. TODO: produce output (add a template in `assets/` and a worked example in `examples/`)
4. Confirm with the user before changing files or running anything with side effects.

## Open questions

- TODO: scope decisions to make before this skill ships.
