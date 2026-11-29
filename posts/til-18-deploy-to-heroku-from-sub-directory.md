---
author: Dung Huynh
date: "09/26/2021 1:05 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 18 - Deploy to heroku from sub directory"
description: Deploy a monorepo subdirectory to Heroku with git subtree push --prefix
tag:
  - heroku
  - devops
---

Today I learned how to deploy a subdirectory (e.g., `server/`) from a monorepo to Heroku. `git subtree push --prefix` sends only that folder's history.

## Add the Heroku remote

```sh
heroku git:remote -a your-app-name
```

## Push the subdirectory

Heroku's buildpack expects the app at the repository root. `git subtree push --prefix server` creates a synthetic commit containing only that folder's history, so Heroku sees a standalone app without restructuring the repo:

```sh
git subtree push --prefix server heroku main
```

## Key takeaway

`git subtree push --prefix server heroku main` deploys one folder without moving the app to the repository root.
