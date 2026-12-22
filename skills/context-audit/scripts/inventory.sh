#!/usr/bin/env bash
# Read-only inventory of agent context files in a repository.
# Usage: inventory.sh [repo-root]   (defaults to the current directory)
# Prints one line per file: lines, approximate tokens (chars / 4), path.
set -euo pipefail

ROOT="${1:-.}"
cd "$ROOT"

# File names matched anywhere in the tree.
NAMES=(
  "AGENTS.md" "CLAUDE.md" "CLAUDE.local.md" "GEMINI.md" "CONVENTIONS.md"
  ".cursorrules" ".windsurfrules" ".clinerules" ".mcp.json"
  "copilot-instructions.md"
)
# Paths (relative to root) whose contents are context.
PATTERNS=(
  "./.claude/settings.json" "./.claude/settings.local.json"
  "./.claude/skills/*/SKILL.md" "./.claude/agents/*.md" "./.claude/commands/*.md"
  "./.cursor/rules/*" "./.github/instructions/*.instructions.md"
  "./.windsurf/rules/*" "./.agents/*"
)

name_args=()
for n in "${NAMES[@]}"; do
  name_args+=(-name "$n" -o)
done
unset 'name_args[${#name_args[@]}-1]'

path_args=()
for p in "${PATTERNS[@]}"; do
  path_args+=(-path "$p" -o)
done
unset 'path_args[${#path_args[@]}-1]'

files=$(
  find . \
    \( -name node_modules -o -name .git -o -name vendor -o -name dist -o -name build -o -name .venv \) -prune -o \
    -type f \( \( "${name_args[@]}" \) -o \( "${path_args[@]}" \) \) -print 2>/dev/null | sort
)

if [ -z "$files" ]; then
  echo "No agent context files found under $(pwd)."
  exit 0
fi

total_tokens=0
count=0
printf "%7s %8s  %s\n" "LINES" "~TOKENS" "PATH"
while IFS= read -r f; do
  lines=$(wc -l < "$f" | tr -d ' ')
  chars=$(wc -c < "$f" | tr -d ' ')
  tokens=$(( chars / 4 ))
  total_tokens=$(( total_tokens + tokens ))
  count=$(( count + 1 ))
  printf "%7s %8s  %s\n" "$lines" "$tokens" "${f#./}"
done <<< "$files"

echo
echo "$count files, ~$total_tokens tokens in total (estimate: characters / 4)."
echo "Note: not every file is loaded every session. Root CLAUDE.md / AGENTS.md and always-on rules are; skills and nested files load on demand."
