---
author: Dung Huynh
date: "09/07/2021 7:43 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 17 - Call eth_sync"
description: Call unsupported JSON-RPC methods like eth_syncing with ethers.js provider.send
tag:
  - web3
  - ethersjs
---

Today I learned how to call Ethereum JSON-RPC methods that ethers.js does not wrap, such as `eth_syncing`. Ethers.js exposes many methods as typed functions, but a particular version may not wrap every standard method.

## Use provider.send

The underlying `JsonRpcProvider.send(method, params)` lets me call standard methods such as `eth_syncing`, as well as node-specific methods that the endpoint supports:

```typescript
const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
const syncing = await provider.send("eth_syncing", []);
```

## Key takeaway

`provider.send` is the fallback for any JSON-RPC method the installed ethers.js version does not expose as a typed function.
