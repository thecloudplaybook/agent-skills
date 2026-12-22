# Installation

Choose one method per agent. Installing the same skills two ways gives you duplicates.

## Claude Code: plugin (recommended)

```bash
claude plugin marketplace add thecloudplaybook/agent-skills
claude plugin install thecloudplaybook-skills@thecloudplaybook
```

The plugin includes only shipped skills (those listed in `.claude-plugin/plugin.json`). Update with `claude plugin marketplace update thecloudplaybook`, or turn on auto-update for the marketplace in `/plugin`.

Plugin skills are namespaced by the plugin name. If another plugin or one of your own skills has the same name, use the full form, for example `/thecloudplaybook-skills:ask-cloud-playbook`.

## Any agent: `npx skills`

```bash
npx skills@latest add thecloudplaybook/agent-skills
```

This copies editable skill folders into your agent's skill directory. Choose the skills you want when prompted. Update with `npx skills@latest update`.

## Manual: clone and link

Useful when you want to edit skills and see changes immediately.

```bash
git clone https://github.com/thecloudplaybook/agent-skills.git
cd agent-skills
scripts/link-skills.sh                  # shipped skills only
scripts/link-skills.sh --include-drafts # also link in-progress/ drafts
```

This symlinks each skill into `~/.claude/skills` and `~/.agents/skills`. `git pull` updates them.

## Manual: copy one skill

Copy a folder from `skills/` into your agent's skill directory, for example `~/.claude/skills/context-audit/` for Claude Code, or `.claude/skills/context-audit/` inside a project to share it with your team through git.

## Uninstall

- Plugin: `claude plugin uninstall thecloudplaybook-skills`
- Linked or copied: delete the skill folders or symlinks from your skill directory.
