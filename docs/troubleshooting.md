# Troubleshooting

## The `/` command doesn't appear

- **Plugin install:** run `/plugin` and check that `thecloudplaybook-skills` is installed and enabled. Restart the agent after installing.
- **Name collision:** if another skill has the same name, use the namespaced form, for example `/thecloudplaybook-skills:context-audit`.
- **Manual install:** check the folder is directly inside the skill directory (`~/.claude/skills/context-audit/SKILL.md`, not nested one level deeper).
- **Draft skill:** skills in `in-progress/` aren't shipped. Link them with `scripts/link-skills.sh --include-drafts`.

## The skill installs but is skipped or shows no description

The `SKILL.md` frontmatter probably doesn't parse. Run `npm run check` in a clone of this repo. Quote any value that contains `: ` or starts with a YAML special character.

## The agent runs a skill I didn't ask for

That skill is model-invoked. If you want it to run only on command, add `disable-model-invocation: true` to its frontmatter in your copy, or open an issue if you think the default is wrong.

## I see every skill twice

You installed the same skills two ways (for example the plugin and `npx skills`). Remove one.

## A bundled script fails

Scripts need `bash`. On Windows use WSL or Git Bash. The skill should fall back to doing the same work by hand; if it doesn't, open an issue with the error.

## Still stuck

Open an issue with the **Bug report** template and include your agent, its version, how you installed, and what you ran.
