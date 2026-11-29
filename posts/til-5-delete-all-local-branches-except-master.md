---
author: Dung Huynh
date: "08/28/2020 11:17 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 5 - Delete all local branches except master"
description: Delete local Git branches except the checked-out keeper branch
tag:
  - cli
  - git
---

Today I learned how to delete all local Git branches except the one I want to keep. Feature branches pile up after merges and clutter `git branch` output.

## Preview the branches

Check out the keeper branch, list local refs, and exclude that exact branch name. `-D` discards even unmerged work, so preview the list first.

```sh
git switch master
git for-each-ref --format='%(refname:short)' refs/heads | grep -vx master
```

## Delete the previewed branches

After you verify the preview, delete the listed branches:

```sh
git for-each-ref --format='%(refname:short)' refs/heads \
  | grep -vx master \
  | while IFS= read -r branch; do git branch -D "$branch"; done
```

Replace `master` with `main` in all three places if `main` is your keeper branch.

## Key takeaway

Preview the exact branch list before using `git branch -D`, and change every `master` reference when `main` is the branch to keep.
