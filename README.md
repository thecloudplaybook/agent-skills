# agent-skills

A collection of reusable Agent Skills for AI engineering, agentic software development, context engineering, system design, platform engineering, security, observability, FinOps, and engineering leadership. Built for engineers and engineering leaders by The Cloud Playbook.

Each skill is a small, focused folder of instructions (`SKILL.md`) plus the references, templates, and examples the agent needs to do one job well. They work with Claude Code and any other agent that supports the [Agent Skills](https://agentskills.io) format. Read them, fork them, adapt them to your team.

## Installation

### Claude Code (plugin, updates itself)

```bash
claude plugin marketplace add thecloudplaybook/agent-skills
claude plugin install thecloudplaybook-skills@thecloudplaybook
```

### Any other agent, or editable copies

```bash
npx skills@latest add thecloudplaybook/agent-skills
```

Pick one method per agent. Installing both gives you every skill twice. See [docs/installation.md](./docs/installation.md) for details and [docs/compatibility.md](./docs/compatibility.md) for supported agents.

### Not sure where to start?

Run **`/ask-cloud-playbook`** and describe your situation. It routes you to the right skill.

## How the skills work

Skills come in two kinds:

- **User-invoked** skills run only when you type them (for example `/context-audit`). Reviews and audits are user-invoked, because you decide when to run them.
- **Model-invoked** skills can also be picked up by the agent on its own when a task fits (for example, asking "write a spec for this" can trigger `spec-writer`).

## Skills by category

| Category | Skill | Invocation | What it does |
|---|---|---|---|
| Getting started | [ask-cloud-playbook](./skills/ask-cloud-playbook/SKILL.md) | User | Routes you to the right skill for your situation. |
| Agentic AI Engineering | agent-readiness-review *(coming soon)* | User | Assess whether a workflow or team is ready to hand work to agents. |
| Agentic Software Engineering | ai-code-review *(coming soon)* | User | Review AI-generated code for correctness, design, and hidden risk. |
| Agentic Software Engineering | spec-writer *(coming soon)* | Model | Turn an idea or conversation into a spec an agent can build from. |
| Context Engineering | [context-audit](./skills/context-audit/SKILL.md) | User | Audit a repo's agent context (CLAUDE.md, AGENTS.md, rules, skills, MCP) for gaps, bloat, staleness, and conflicts. |
| AI System Design | architecture-review *(coming soon)* | User | Review an AI system's architecture against reliability, cost, and security concerns. |
| AI Platform Engineering | *(coming soon)* | | Infrastructure readiness, deployment review. |
| AI Security | agent-security-review *(coming soon)* | User | Review an agent's permissions, tools, MCP servers, and data exposure. |
| AI Reliability and Evaluations | eval-generator *(coming soon)* | Model | Generate evaluation cases and graders for an AI feature. |
| AI Reliability and Evaluations | observability-review *(coming soon)* | User | Check that an AI system's traces, metrics, and logs can explain its failures. |
| AI Economics and FinOps | agent-cost-analysis *(coming soon)* | User | Estimate and reduce the token and infrastructure cost of an agent workflow. |
| Engineering Leadership | engineering-decision-memo *(coming soon)* | Model | Write a decision memo with options, trade-offs, and a recommendation. |

Skills marked *coming soon* are drafts in [in-progress/](./in-progress/). They are not shipped in the plugin yet.

## Repository layout

```
skills/          shipped skills, one folder each
in-progress/     drafts, not shipped
templates/       starting point for new skills
docs/            installation, compatibility, troubleshooting, per-skill docs
tests/           fixtures and test cases for each skill
scripts/         link skills locally, validate frontmatter, scaffold new skills
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). To report a security issue, see [SECURITY.md](./SECURITY.md).

## License

[MIT](./LICENSE)
