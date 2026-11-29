---
author: Dung Huynh
date: "02/23/2023 7:19 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 37 - How to fix Session ID unknown with socket.io"
description: Fix Socket.io Session ID unknown in multi-server setups by forcing websocket transport only
tag:
  - session id unknown
  - socket.io
---

Today I learned why Socket.io can report "Session ID unknown" behind a load balancer with multiple server instances. HTTP long-polling sends separate requests that can land on different nodes.

## Why sessions disappear

Each node maintains its own session store, so the second request finds no matching session ID.

## Force WebSockets

Disable HTTP long-polling, use WebSockets only:

```typescript
// Client-side
const socket = io({
  transports: ["websocket"],
});
```

Restricting transport to `websocket` keeps a persistent connection on one node, eliminating the need for sticky sessions.

[Reference](https://socket.io/docs/v4/using-multiple-nodes/)

## Key takeaway

A persistent WebSocket connection avoids the per-node session store problem. I do not need sticky sessions when every socket stays on one node.
