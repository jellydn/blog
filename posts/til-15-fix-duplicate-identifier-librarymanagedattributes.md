---
author: Dung Huynh
date: "08/21/2021 10:22 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 15 - Fix Duplicate identifier 'LibraryManagedAttributes"
description: Fix Duplicate identifier LibraryManagedAttributes by deduplicating @types/react with yarn-deduplicate
tag:
  - react
  - typescript
---

Today I learned how to fix the TypeScript "Duplicate identifier 'LibraryManagedAttributes'" error in React projects. Duplicate `@types/react` versions can declare the same global name.

## Deduplicate the lockfile

When two packages depend on compatible ranges of `@types/react`, Yarn can still install duplicate versions and TypeScript sees conflicting global declarations. `yarn-deduplicate` can select one version that satisfies both ranges:

```sh
npx yarn-deduplicate yarn.lock
```

Then reinstall dependencies:

```sh
yarn install
```

## Caveats

If the ranges are incompatible, align the dependencies or add a resolution before deduplicating.

## Key takeaway

Run `npx yarn-deduplicate yarn.lock` and then `yarn install` when both packages accept one version. Incompatible ranges need a dependency change first.
