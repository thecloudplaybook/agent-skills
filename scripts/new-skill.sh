#!/usr/bin/env bash
# Scaffold a new draft skill from templates/skill-template into in-progress/<name>.
# Usage: scripts/new-skill.sh <skill-name>
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
name="${1:-}"

if [[ ! "$name" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]]; then
  echo "usage: $0 <skill-name>   (lowercase letters, numbers, hyphens)" >&2
  exit 1
fi
for existing in "$REPO/skills/$name" "$REPO/in-progress/$name"; do
  if [ -e "$existing" ]; then
    echo "error: $existing already exists" >&2
    exit 1
  fi
done

dest="$REPO/in-progress/$name"
cp -R "$REPO/templates/skill-template" "$dest"
sed -i.bak "s/^name: skill-name$/name: $name/" "$dest/SKILL.md" && rm "$dest/SKILL.md.bak"
mkdir -p "$REPO/tests/$name"
printf '# Test cases: %s\n\n| # | Fixture / input | Expected behaviour |\n|---|---|---|\n| 1 | TODO | TODO |\n' "$name" > "$REPO/tests/$name/test-cases.md"

echo "Created $dest and tests/$name/test-cases.md"
echo "Next: edit SKILL.md (description, category, invocation), then run npm run check."
