---
author: Dung Huynh
date: "07/25/2022 11:27 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 29 - Git version"
description: Auto-generate semantic versions from git history in GitHub Actions with codacy/git-version
tag:
  - github action
  - semver
---

Today I learned how to generate a semantic version from git history inside a GitHub Actions workflow. Manual version bumps drift from actual releases.

## Generate the version in CI

The `codacy/git-version` action reads tags and conventional commits and produces a semver string for artifacts or Docker images on every push:

```yaml
name: Git Version
on:
  push:
    branches: [main, release]

jobs:
  version:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0

      - uses: codacy/git-version@2.5.4
        id: version

      - run: echo "${{ steps.version.outputs.version }}"
```

## Key takeaway

With `fetch-depth: 0`, the action sees the full history it needs to read tags and commits. I can tag each push with the version it outputs.
