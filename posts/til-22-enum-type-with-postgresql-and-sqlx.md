---
author: Dung Huynh
date: "10/23/2021 1:06 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 22 - Enum Type with PostgreSQL and sqlx"
description: Implement Scan and Value for PostgreSQL enum arrays in Go with lib/pq
tag:
  - go
  - sqlx
  - enum type
---

Today I learned how to read and write PostgreSQL enum arrays in Go with sqlx. PostgreSQL returns them in its array text format, which includes quoting and escaping rules.

## Implement Scan and Value

Delegate that format to `lib/pq` instead of splitting on commas, then convert between `[]string` and your enum type:

```go
import (
    "database/sql/driver"

    "github.com/lib/pq"
)

type ProjectSector string
type ProjectSectors []ProjectSector

func (ps *ProjectSectors) Scan(val interface{}) error {
    var values pq.StringArray
    if err := values.Scan(val); err != nil {
        return err
    }

    *ps = make(ProjectSectors, len(values))
    for i, value := range values {
        (*ps)[i] = ProjectSector(value)
    }
    return nil
}

func (ps ProjectSectors) Value() (driver.Value, error) {
    if ps == nil {
        return nil, nil
    }

    values := make(pq.StringArray, len(ps))
    for i, value := range ps {
        values[i] = string(value)
    }
    return values.Value()
}
```

## Key takeaway

`pq.StringArray` handles the PostgreSQL array text format, so the custom methods only need to convert between `[]string` and the enum type.
