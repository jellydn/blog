---
author: Dung Huynh
date: "11/09/2022 12:27 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 33 - Auto-merge your pull request on GitHub with Renovate bot"
description: Auto-merge passing Renovate PRs for non-major dependency updates via renovate.json
tag:
  - renovate
  - auto-merge
---

Today I learned how to let Renovate merge minor and patch dependency updates once CI passes. I still review major releases by hand.

## The configuration

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:base", "group:allNonMajor"],
  "automerge": true,
  "major": { "automerge": false }
}
```

## Why I keep majors manual

Renovate opens a PR per dependency bump, which clutters my review queue. Setting `automerge: true` with `major.automerge: false` lets safe updates land automatically while I manually review breaking major releases.

- `automerge: true` - auto-merge passing PRs
- `major.automerge: false` - require manual review for major versions

## Key takeaway

Auto-merge works when CI gates the change and major versions stay opt-in. I get fewer review pings without giving up control over breaking updates.
