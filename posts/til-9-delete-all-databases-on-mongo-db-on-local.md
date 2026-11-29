---
author: Dung Huynh
date: "02/04/2021 10:33 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 9 - Delete all databases on mongo db on local"
description: Drop local MongoDB application databases while preserving system databases
tag:
  - mongodb
  - cli
---

Today I learned how to drop every application database on a local MongoDB instance while preserving the `admin`, `config`, and `local` system databases. Switching between projects leaves test databases behind.

## Drop the leftovers

Filter the protected system databases out of `getDBNames()`, then call `dropDatabase()` on each remaining sibling database. Run this only against a disposable local instance.

```sh
mongo --quiet --eval 'db.getMongo().getDBNames().filter(function(i){return ["admin","config","local"].indexOf(i) === -1}).forEach(function(i){db.getSiblingDB(i).dropDatabase()})'
```

**For MongoDB 5+ (mongosh):**

```sh
mongosh --quiet --eval 'db.getMongo().getDBNames().filter(i=>!["admin","config","local"].includes(i)).forEach(i=>db.getSiblingDB(i).dropDatabase())'
```

## Key takeaway

Filtering `admin`, `config`, and `local` out of `getDBNames()` clears the test databases without touching the system databases, on a disposable local instance only.
