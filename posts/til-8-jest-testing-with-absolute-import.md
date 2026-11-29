---
author: Dung Huynh
date: "02/03/2021 4:31 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 8 - Jest testing with absolute import"
description: Resolve @/ absolute imports in Jest with moduleNameMapper
tag:
  - testing
  - jest
---

Today I learned how to make Jest resolve absolute imports the same way my app does (e.g., `@/components/Button`). Jest does not automatically apply TypeScript path aliases.

## Map the alias

Map the `@/` prefix to the project root with `moduleNameMapper` so tests resolve `@/components/Button` like the application does.

```js
// jest.config.js
module.exports = {
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};
```

## Key takeaway

Add `moduleNameMapper` to the Jest config when an app uses `@/` imports, or tests will not resolve them.
