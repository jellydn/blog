---
author: Dung Huynh
date: "10/16/2023 3:48 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 42 - Cherry pick from pull request"
description: Apply a GitHub pull request to your local branch in one step with hub am -3
tag:
  - github
  - git
  - hub
---

Today I learned how to apply all commits from a GitHub pull request to my local branch in one step with `hub am`. Manual cherry-picking means finding each commit hash, applying them one by one, and resolving conflicts separately.

## Install hub

```bash
brew install hub
```

## Configure hub access

Edit `~/.config/hub`:

```yaml
github.com:
  - user: YOUR_USERNAME
    oauth_token: ghp_YOUR_TOKEN
    protocol: https
```

## Apply the pull request

`hub am` downloads the PR as mailbox patches and applies the full series in order. I use `-3` for three-way merge support:

```bash
hub am -3 https://github.com/user/repo/pull/123
```

- `-3`: three-way merge for better conflict resolution
- URL: any PR or commit URL

## Key takeaway

I can bring a whole PR into my branch with one command. The URL accepts any PR or commit URL, and `-3` gives git a better chance at conflicts.
