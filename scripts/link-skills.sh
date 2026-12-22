#!/usr/bin/env bash
# Symlink every shipped skill (skills/*) into the local skill directories:
#   ~/.claude/skills   Claude Code
#   ~/.agents/skills   Codex and other Agent Skills-compatible agents
# Each entry is a symlink into this repo, so a `git pull` keeps them current.
# Pass --include-drafts to also link in-progress/* while you work on them.
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
DESTS=("$HOME/.claude/skills" "$HOME/.agents/skills")

SOURCES=("$REPO/skills")
if [ "${1:-}" = "--include-drafts" ]; then
  SOURCES+=("$REPO/in-progress")
fi

for DEST in "${DESTS[@]}"; do
  if [ -L "$DEST" ]; then
    resolved="$(readlink -f "$DEST")"
    case "$resolved" in
      "$REPO"|"$REPO"/*)
        echo "error: $DEST is a symlink into this repo. Remove it and re-run." >&2
        exit 1
        ;;
    esac
  fi
  mkdir -p "$DEST"

  for src_root in "${SOURCES[@]}"; do
    for skill_md in "$src_root"/*/SKILL.md; do
      [ -e "$skill_md" ] || continue
      src="$(dirname "$skill_md")"
      name="$(basename "$src")"
      target="$DEST/$name"
      if [ -e "$target" ] && [ ! -L "$target" ]; then
        echo "skip $name: $target exists and is not a symlink (remove it to link this repo's copy)" >&2
        continue
      fi
      ln -sfn "$src" "$target"
      echo "linked $name -> $target"
    done
  done
done
