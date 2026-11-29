---
author: Dung Huynh
date: "10/08/2020 12:06 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 7 - Use tsconfig.json for ts-node"
description: "Override ts-node compiler options like module: commonjs inside tsconfig.json"
tag:
  - typescript
  - ts-node
---

Today I learned that ts-node reads runtime-specific compiler overrides from a `ts-node` section in `tsconfig.json`. My build can target ES modules while ts-node needs CommonJS to execute scripts with `require()`.

## Keep one config file

Putting overrides in `tsconfig.json` keeps one config file instead of passing flags on every ts-node invocation.

```json
{
  "ts-node": {
    "compilerOptions": {
      "module": "commonjs"
    }
  },
  "compilerOptions": {
    // Your project config
  }
}
```

## Key takeaway

Set `"module": "commonjs"` under the `ts-node` key when scripts must run with `require()`, without changing the build target.
