#!/usr/bin/env bash
# Usage: bash scripts/push-to-github.sh https://github.com/<user>/<repo>.git
# Creates the first commit of this project and pushes it to an EMPTY GitHub repository.
set -euo pipefail
REPO_URL="${1:-}"
if [ -z "$REPO_URL" ]; then echo "Usage: bash scripts/push-to-github.sh <github repo url>"; exit 1; fi
cd "$(dirname "$0")/.."

[ -d .git ] || git init -b main
git add -A
git commit -m "Legends UI: shadcn docs site themed with Legends and Nickelodeon tokens

- Token pipeline mirrors the Figma Legends Foundations file (827 variables)
- Theme (Legends | Nickelodeon) and Layout (Desktop | Tablet | Mobile) modes
- shadcn components bound to the Layout and Card tokens
- Cards section: six card families and the kit consolidation map

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01N8N2X4QzH4GDwpMtNafLof" || echo "(nothing new to commit)"

git remote get-url origin >/dev/null 2>&1 && git remote set-url origin "$REPO_URL" || git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main
echo "Done: $REPO_URL"
