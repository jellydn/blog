---
author: Dung Huynh
date: "03/09/2023 11:21 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 38 - Cherry pick git merge from CLI"
description: Cherry-pick a merge commit to another branch with git cherry-pick -m 1
tag:
  - git
  - cli
---

Today I learned how to cherry-pick a merge commit onto another branch by telling git which parent to treat as the baseline. A merge commit has two parents, so git does not know which diff to apply.

## Pick the parent

`-m 1` tells git to treat the first parent (usually main) as the baseline and replay the changes introduced by the merge.

```sh
git cherry-pick <merge-commit-hash> -m 1
```

`-m 1` specifies the first parent branch as the source of changes.

## Key takeaway

For a merge commit, I pass `-m 1` and replay the change against the first parent. Without that flag, git cannot pick the diff.
