---
author: Dung Huynh
date: "10/20/2021 12:01 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 20 - How to fix unsupported Scan, storing driver.Value type []uint8 into type"
description: Custom Scan for JSON columns in Go sqlx
tag:
  - go
  - sqlx
---

Today I learned how to fix the "unsupported Scan" error when scanning JSON database columns into custom Go types. sqlx can't automatically scan JSON/JSONB columns into custom structs.

## Implement sql.Scanner

A custom `Scan` method implements the `sql.Scanner` interface:

```go
type Registries []Registry

func (r *Registries) Scan(src interface{}) error {
    var data []byte
    switch v := src.(type) {
    case []byte:
        data = v
    case string:
        data = []byte(v)
    case nil:
        return nil
    }
    return json.Unmarshal(data, r)
}
```

## Key takeaway

Adding `Scan` lets sqlx read JSON/JSONB columns into a custom struct type.
