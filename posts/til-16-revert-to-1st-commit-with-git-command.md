---
author: Dung Huynh
date: "07/23/2021 11:09 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 16 - Revert to 1st commit with Git command"
description: Start a Git repository history over while keeping the working-tree files
tag:
  - git
  - cli
---

Today I learned how to clear a Git branch's history while keeping every working-tree file. Removing the branch pointer leaves the files in place.

## Start a fresh history

`git update-ref -d HEAD` deletes the branch pointer without touching the working tree or index. The old tracked files therefore appear as staged additions on the unborn branch. Remove them from the index to leave the files untracked, then start a fresh history:

```sh
git update-ref -d HEAD
git rm --cached -r .
```

## Caveats

This rewrites local history. Back up the repository first, and do not use it on a shared branch. The old commits remain recoverable through `git reflog` until Git prunes them, so I can find the previous commit ID there if needed.

## Key takeaway

`git update-ref -d HEAD` clears the branch pointer and `git rm --cached -r .` leaves the files untracked. Back up first, because this rewrites local history.
