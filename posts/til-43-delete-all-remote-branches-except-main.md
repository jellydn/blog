---
author: Dung Huynh
date: "01/13/2024 6:48 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 43 - Delete all remote branches except main"
description: Delete origin branches except main with exact ref filtering and git push --delete
tag:
  - github
  - git
  - hub
---

Today I learned how to delete all remote branches on origin except the one I want to keep (main). Merged feature branches linger on origin after local cleanup.

## Preview the branches

I prune stale tracking refs, list only refs under `origin`, and exclude the exact `HEAD` and `main` names:

```sh
git remote prune origin
git for-each-ref --format='%(refname:strip=3)' refs/remotes/origin \
  | grep -Ev '^(HEAD|main)$'
```

Preview the list first because remote deletion affects everyone using the repository.

## Delete the verified list

After I verify the preview, I run the same exact filter and delete each branch:

```sh
git for-each-ref --format='%(refname:strip=3)' refs/remotes/origin \
  | grep -Ev '^(HEAD|main)$' \
  | while IFS= read -r branch; do git push origin --delete "$branch"; done
```

## Key takeaway

I prune, preview with the exact `^(HEAD|main)$` filter, and only then push deletes. Remote deletion affects everyone, so the preview is not optional.
