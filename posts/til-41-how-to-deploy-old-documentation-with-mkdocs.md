---
author: Dung Huynh
date: "07/14/2023 9:48 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 41 - How to deploy old legacy documentation with MkDocs"
description: Host legacy documentation versions (e.g. TypeORM v0.2) with MkDocs and deploy to Vercel
tag:
  - typeorm
  - markdown
---

Today I learned how to deploy an older version of a project's documentation when the official site only shows the latest release. Projects like TypeORM retire old docs when they ship a major version, but I may still be on v0.2.

## Download the tagged release

Downloading a snapshot of a tagged release with `degit`, building it with MkDocs, and deploying to Vercel gives me a standalone docs site for the version I'm actually running. The snapshot does not include Git history.

```sh
npx degit typeorm/typeorm#0.2.38 typeorm-legacy
```

## Configure MkDocs

```yaml
site_name: TypeORM v0.2.38
site_url: https://your-url.com/
theme: readthedocs
```

## Build and deploy

```sh
pip install mkdocs
mkdocs build
npx vercel deploy
```

Demo: [typeorm-02-38.onrender.com](https://typeorm-02-38.onrender.com/)

## Key takeaway

A tagged snapshot plus MkDocs is enough to keep legacy docs online. I get the version I run, without Git history.
