#!/bin/sh
# List active git worktrees and flag any with uncommitted changes
git worktree list --porcelain | awk '/^worktree /{print $2}' | while read -r wt; do
  status=$(git -C "$wt" status --porcelain)
  if [ -n "$status" ]; then
    echo "DIRTY: $wt"
  else
    echo "CLEAN: $wt"
  fi
done
