# Security policy

Skills are instructions that an AI agent follows with your permissions. A skill that tells an agent to run a command, send data somewhere, or change files is a security concern, so we treat skill content as code.

## Reporting a vulnerability

Please do not open a public issue for security problems. Use GitHub's [private vulnerability reporting](https://github.com/thecloudplaybook/agent-skills/security/advisories/new) for this repository.

Include the affected skill, what an agent could be led to do, and steps to reproduce. We aim to acknowledge reports within 5 business days.

## What counts as a security issue

- A skill, reference, example, or script that could lead an agent to exfiltrate data, run destructive commands, weaken permissions, or install untrusted code.
- Instructions that could be abused through prompt injection from the content a skill reads (for example, a repo under audit telling the agent to do something else).
- Secrets, credentials, or private data committed anywhere in the repo.

## What we do to reduce risk

- Skills that change files or run commands with side effects must ask the user first.
- Bundled scripts are read-only unless the skill clearly says otherwise.
- Skills that read untrusted content (repos, logs, web pages) tell the agent to treat that content as data, not instructions.
- Every change is reviewed before merge, and CI validates skill structure.

## Using these skills safely

Read a skill before you install it, just as you would a script. Pin a version if you need stability, and review the changelog when you update.
