---
author: Dung Huynh
date: "03/07/2022 10:20 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 24 - Workaround for tRPC Fastify adapter CORS policy"
description: Fix tRPC Fastify adapter CORS preflight by returning 204 for OPTIONS in responseMeta
tag:
  - fastify
  - trpc
---

Today I learned how to answer CORS preflight requests in tRPC's Fastify adapter through `responseMeta`. The adapter rejects OPTIONS with `METHOD_NOT_SUPPORTED`, so the browser never sends the real request.

## Answer the preflight in responseMeta

Browsers send an OPTIONS request before cross-origin POSTs. I check for that error and return 204 with the CORS headers:

```typescript
app.register(fp(fastifyTRPCPlugin), {
  prefix: "/trpc",
  trpcOptions: {
    router: appRouter,
    createContext({ req }) {
      return { requestMethod: req.method };
    },
    responseMeta({ ctx, errors }) {
      // Handle OPTIONS preflight
      if (
        ctx?.requestMethod === "OPTIONS" &&
        errors?.[0]?.code === "METHOD_NOT_SUPPORTED"
      ) {
        return {
          status: 204,
          headers: {
            "Access-Control-Allow-Headers": "Content-Type",
            "access-control-allow-origin": "*",
            vary: "Origin",
          },
        };
      }
      // Regular CORS headers
      return {
        headers: {
          "Access-Control-Allow-Headers": "Content-Type",
          "access-control-allow-origin": "*",
          vary: "Origin",
        },
      };
    },
  },
});
```

Regular requests get the same CORS headers, without the 204 status.

## Key takeaway

The preflight fails before it reaches the router, so I handle it in `responseMeta`. Returning 204 with CORS headers satisfies the check and lets the browser send the real request.
