---
author: Dung Huynh
date: "05/31/2022 11:41 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 26 - How to connect to Redis on AWS (Amazon ElastiCache)"
description: Connect ioredis to AWS ElastiCache over TLS with lazyConnect and reconnectOnError
tag:
  - redis
  - aws
  - amazon elasticache
---

Today I learned how to connect ioredis to AWS ElastiCache with TLS and resilient reconnection settings. ElastiCache can enforce TLS through a `rediss://` URL and can briefly return `READONLY` during failover.

## The ioredis setup

`lazyConnect` defers the handshake until the first command:

```typescript
import Redis from "ioredis";

const redisClient = new Redis(process.env.REDIS_URL, {
  lazyConnect: true,
  connectTimeout: 15000,
  retryStrategy: (times) => Math.min(times * 30, 1000),
  reconnectOnError(err) {
    // The replica rejected the command, so it is safe to resend after reconnecting.
    return /READONLY/.test(err.message) ? 2 : false;
  },
});
```

## Retry only what is safe

Returning `2` from `reconnectOnError` reconnects and resends a command rejected with `READONLY`. Do not automatically resend timed-out writes because the server may already have applied them.

## Key takeaway

TLS through `rediss://` plus `lazyConnect` covers the connection. On errors, resend `READONLY` commands after reconnecting and leave timed-out writes out of automatic retries.
