# Contributing

Thanks for helping improve these skills. Issues and pull requests are welcome.

## Proposing a new skill

Open an issue with the **New skill** template first. Describe the job the skill does, who runs it, and what a good result looks like. A skill should do one job well; if it needs the word "and" to describe, it may be two skills.

## Making a change

1. Fork and clone the repo, then run `npm install`.
2. For a new skill, run `scripts/new-skill.sh <name>`. It copies `templates/skill-template/` into `in-progress/<name>/`.
3. Write the skill. Follow the rules in [AGENTS.md](./AGENTS.md): folder layout, frontmatter, and the checklist for shipping.
4. Test it locally: `scripts/link-skills.sh` links shipped skills into your agent. Run the cases in `tests/<name>/test-cases.md` against the fixtures in `tests/fixtures/`.
5. Run `npm run check` and, if you touched `.claude-plugin/`, `claude plugin validate . --strict`.
6. Add an entry to `CHANGELOG.md` under **Unreleased**.
7. Open a pull request using the template.

## Writing good skills

- Write for the agent. Be specific about steps, inputs, outputs, and when to stop and ask.
- Keep `SKILL.md` short. Put long criteria, rubrics, and checklists in `references/` and say when to read them.
- Give the agent an output template in `assets/` and a worked example in `examples/`. Agents imitate examples well.
- Skills that change files, run commands with side effects, or call external services must ask the user first.
- Never put secrets, internal URLs, or customer data in a skill, an example, or a fixture.

## Code of conduct

Be kind, assume good intent, and keep feedback about the work.
