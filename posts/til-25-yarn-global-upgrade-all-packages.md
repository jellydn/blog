---
author: Dung Huynh
date: "05/13/2022 1:00 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 25 - Yarn global upgrade all packages"
description: Upgrade globally installed Yarn Classic packages with yarn global upgrade
tag:
  - yarn
  - cli
---

Today I learned that Yarn Classic can upgrade every global package in one command. It updates them within their declared version ranges.

## Upgrade all globals

```sh
yarn global upgrade

# Ignore declared version ranges and install the latest releases
yarn global upgrade --latest
```

## Key takeaway

Use `yarn global upgrade` for the normal update. Add `--latest` only when I want the latest releases even if that ignores the declared ranges.
