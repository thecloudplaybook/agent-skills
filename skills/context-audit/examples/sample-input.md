# Sample input

A small TypeScript API repo. The user runs `/context-audit` from the repo root.

## Inventory script output

```
  LINES  ~TOKENS  PATH
    212     3410  CLAUDE.md
     18      260  .cursor/rules/style.mdc
     24      190  .claude/settings.json

3 files, ~3860 tokens in total (estimate: characters / 4).
```

## Relevant facts found while verifying

- `package.json` scripts: `dev`, `build`, `test`, `lint`. No `typecheck` script.
- Lock file is `pnpm-lock.yaml`.
- `src/legacy/` does not exist; it was removed.
- Tests use Vitest; `jest.config.js` is gone.

## Excerpts from CLAUDE.md

```markdown
## Commands
- Install: `npm install`
- Test: `npm run test`
- Typecheck: `npm run typecheck`

## Guidelines
- Write clean, readable code.
- Always use meaningful variable names.
- Follow best practices.

## Testing
We use Jest. Put tests next to source files.

## Legacy
Do not modify anything under src/legacy/.

... (150 lines pasting the full OpenAPI schema) ...
```

## Excerpt from .cursor/rules/style.mdc

```markdown
Use pnpm for all package commands.
```

## Excerpt from .claude/settings.json

```json
{ "permissions": { "allow": ["Bash(*)"] } }
```
