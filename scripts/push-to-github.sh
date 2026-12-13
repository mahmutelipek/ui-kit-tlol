#!/usr/bin/env bash
# Usage: bash scripts/push-to-github.sh https://github.com/<user>/<repo>.git ["commit message"]
# Creates the first commit of this project and pushes it to an EMPTY GitHub repository.
set -euo pipefail
REPO_URL="${1:-}"
if [ -z "$REPO_URL" ]; then echo "Usage: bash scripts/push-to-github.sh <github repo url>"; exit 1; fi
cd "$(dirname "$0")/.."

[ -d .git ] || git init -b main
git add -A
git commit -m "${2:-Update Legends UI}

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" || echo "(nothing new to commit)"

git remote get-url origin >/dev/null 2>&1 && git remote set-url origin "$REPO_URL" || git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main
echo "Done: $REPO_URL"
