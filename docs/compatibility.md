# Compatibility

Skills follow the [Agent Skills](https://agentskills.io) format: a folder with a `SKILL.md` file (YAML frontmatter plus Markdown instructions) and optional supporting files. Any agent that supports the format can use them.

| Agent | Install method | User-invoked (`/name`) | Notes |
|---|---|---|---|
| Claude Code | Plugin, `npx skills`, or manual | Yes | Primary target. Honors `disable-model-invocation`. |
| Other Agent Skills-compatible agents (Codex, Cursor, Gemini CLI, GitHub Copilot, and others) | `npx skills` or manual | Varies | Check your agent's docs for how it loads skills and whether it honors `disable-model-invocation`. |

Support for skills changes quickly across agents. If something here is out of date, please open an issue.

## Frontmatter fields used

| Field | Purpose | If your agent ignores it |
|---|---|---|
| `name` | Skill identifier and command name | Required everywhere |
| `description` | What the skill does and when to use it | Required everywhere |
| `disable-model-invocation` | Run only when the user types the command | The agent may also pick the skill on its own |
| `metadata.category` | Category for this repo's README and checks | No effect on behavior |

## Scripts

Some skills bundle scripts (for example `context-audit/scripts/inventory.sh`). They need `bash` and standard Unix tools (`find`, `wc`). On Windows, use WSL or Git Bash, or let the agent follow the manual fallback the skill describes.

## Models

Skills are plain instructions and work with any capable model. Long audits and reviews work best with models that handle large context well.
