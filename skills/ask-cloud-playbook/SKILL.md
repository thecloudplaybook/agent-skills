---
name: ask-cloud-playbook
description: Ask which Cloud Playbook skill fits your situation. A router over every skill in this collection.
disable-model-invocation: true
metadata:
  category: getting-started
---

# Ask Cloud Playbook

The user has a situation and doesn't know which skill to use. Your job is to route them, not to do the work.

## How to route

1. If the user described their situation in the message, use it. If not, ask one question: "What are you trying to do, and what are you working on (a repo, a design, a decision, a running system)?"
2. Match the situation to one skill in the map below. If two could fit, ask one short question to tell them apart.
3. Before you describe what a skill does or how to run it, read that skill's `SKILL.md`. The summaries here are only for orientation and may lag behind the skill itself.
4. Reply with:
   - the skill to run, as a command (for example `/context-audit`),
   - one sentence on why it fits,
   - what to have ready before running it,
   - what to run next, if a follow-on skill applies.
5. Do not run the skill yourself. User-invoked skills run only when the user types them.

If nothing in the map fits, say so plainly and suggest the closest skill, or none.

## Skill map

### Available now

| Situation | Skill | Notes |
|---|---|---|
| "The agent keeps ignoring our conventions", "our CLAUDE.md is huge", "is our repo set up well for agents?", onboarding a repo to coding agents | `/context-audit` | Audits CLAUDE.md, AGENTS.md, rules, skills, and MCP config. Run it from the repo root. Read-only unless the user approves fixes. |

### Coming soon

These are drafts in `in-progress/` and are not installed yet. If the user's situation matches one, tell them it's planned, and suggest what they can do today.

| Situation | Planned skill | Today, try |
|---|---|---|
| Is this team or workflow ready to hand work to agents? | agent-readiness-review | `/context-audit` covers the repo side of readiness. |
| Reviewing a PR or diff written by an AI | ai-code-review | Your agent's built-in code review. |
| Turning an idea or thread into a buildable spec | spec-writer | |
| Reviewing an AI system's architecture | architecture-review | |
| Checking an agent's permissions, tools, or MCP servers for risk | agent-security-review | `/context-audit` flags secrets and over-broad permissions in context files. |
| Writing evaluation cases for an AI feature | eval-generator | |
| Checking whether an AI system's telemetry can explain its failures | observability-review | |
| Estimating or reducing what an agent workflow costs | agent-cost-analysis | `/context-audit` reports context token cost. |
| Writing up a technical decision for leadership | engineering-decision-memo | |

## Common flows

- **Preparing a repo for coding agents**: `/context-audit`, apply the fixes it proposes, then re-run it to confirm the score went up.
