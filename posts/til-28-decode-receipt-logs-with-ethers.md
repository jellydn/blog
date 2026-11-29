---
author: Dung Huynh
date: "07/15/2022 11:27 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 28 - Decode receipt logs with ethers"
description: Decode Ethereum transaction receipt event logs with ethers.js Interface.parseLog
tag:
  - tx receipt
  - abi decoder
---

Today I learned how to turn Ethereum receipt logs into named events with `Interface.parseLog`. Receipt logs store topics and data as raw bytes, so the ABI is what gives me event names and arguments.

## Decode by contract address

`parseLog` matches topic0 to the event signature and decodes the remaining fields into typed JavaScript values:

```typescript
import { ethers } from "ethers";

const iface = new ethers.utils.Interface(abi);

function decodeLogs(logs: Log[], contractAddress: string) {
  return logs
    .filter(
      (log) => log.address.toLowerCase() === contractAddress.toLowerCase(),
    )
    .map((log) => iface.parseLog({ topics: log.topics, data: log.data }))
    .filter(Boolean);
}
```

## Key takeaway

Filter the logs by contract address first, then let the ABI decode them. Without the ABI, the topics and data stay unreadable bytes.
