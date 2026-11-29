---
author: Dung Huynh
date: "09/14/2022 12:27 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 31 - Fix build error on oclif CLI for Typescript 4.8.3"
description: Fix TS2344 error in oclif with tsup
tag:
  - cli
  - oclif
  - tsup
---

Today I learned how to fix `error TS2344: Type 'F' does not satisfy the constraint 'FlagOutput'` in an oclif CLI with TypeScript 4.8+. TypeScript 4.8 introduced stricter type checking that breaks oclif's default `tsc` build.

## Replace tsc with tsup

Change the build script in `package.json`:

```json
{
  "build": "tsup"
}
```

Then add `tsup.config.json`:

```json
{
  "entry": ["src/**/*.ts"],
  "splitting": false,
  "sourcemap": true,
  "clean": true
}
```

## Key takeaway

For oclif on TypeScript 4.8+, `tsup` replaces the failing `tsc` build. The config keeps splitting off, sourcemaps on, and a clean output directory.
