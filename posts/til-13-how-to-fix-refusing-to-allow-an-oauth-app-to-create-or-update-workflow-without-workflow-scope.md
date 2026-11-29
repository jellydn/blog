---
author: Dung Huynh
date: "05/21/2021 1:56 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 13 - How to fix refusing to allow an OAuth App to create or update workflow"
description: Fix GitHub's OAuth workflow scope error with gh auth refresh
tag:
  - github
  - cli
---

Today I learned how to fix the "refusing to allow an OAuth App to create or update workflow" error when pushing GitHub Actions files. The token stored by GitHub CLI needs the `workflow` scope.

## Refresh the token

GitHub requires the `workflow` scope to modify files under `.github/workflows/`. If GitHub CLI's stored token lacks that scope, request it explicitly and authenticate again:

```sh
gh auth refresh -s workflow
```

`gh auth switch` only selects an account that is already authenticated; it does not add scopes.

## Key takeaway

When a push is blocked by the workflow scope error, run `gh auth refresh -s workflow`. Switching accounts does not add the scope.
