---
author: Dung Huynh
date: "08/15/2020 12:41 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 3 - Rename all JS to TS files"
description: Bulk-rename .js files to .ts recursively with find and mv during a TypeScript migration
tag:
  - til
  - cli
---

Today I learned a safe way to rename every `.js` file under a directory to `.ts` in one shell command. TypeScript checks `.ts` and `.tsx` files by default, and it can also check JavaScript when you enable `allowJs` and `checkJs`, so renaming is only necessary when you want the files converted to TypeScript.

## Preview before renaming

Check the files first and look for existing `.ts` destinations before a bulk rename.

## The rename command

```sh
find src -name "*.js" -print
find src -name "*.js" -exec sh -c '
  for source do
    destination=${source%.js}.ts
    if [ -e "$destination" ]; then
      echo "Skipping $source: $destination already exists" >&2
    else
      mv "$source" "$destination"
    fi
  done
' sh {} +
```

## Key takeaway

Preview the files and skip destinations that already exist so a bulk rename does not overwrite TypeScript work.
