---
author: Dung Huynh
date: "12/05/2022 12:24 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 34 - Remove some files from last commit"
description: Undo the last git commit but keep changes staged with git reset --soft HEAD~1
tag:
  - git
---

Today I learned how to undo the last commit without losing the changes in it. `git reset --soft HEAD~1` moves the branch pointer back one commit while leaving the index and working tree alone.

## The soft reset

```sh
git reset --soft HEAD~1
```

Files return to staging area. I remove unwanted files with `git reset <files>`, then re-commit. That leaves a clean set to commit, with no re-editing needed.

## Key takeaway

A soft reset lets me rebuild a commit from what is already staged. I unstage the extra files and commit the rest.
