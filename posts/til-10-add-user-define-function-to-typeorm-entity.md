---
author: Dung Huynh
date: "02/05/2021 11:56 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 10 - Add User Define Function to TypeORM entity"
description: Select from a SQL user-defined function in TypeORM QueryBuilder with addSelect
tag:
  - typeorm
  - database
---

Today I learned how to map a SQL user-defined function (UDF) result to a TypeORM entity field with `addSelect`. TypeORM has no first-class UDF support — it only knows about table columns.

## Map the computed value

Adding a virtual `@Column` with `insert: false` and aliasing the UDF as `tableName_columnName` in QueryBuilder lets me read computed values as entity properties.

**1. Add virtual column to entity:**

```typescript
@Column('int', { insert: false, readonly: true })
public qty: number;
```

**2. Select UDF in QueryBuilder:**

```typescript
repository
  .createQueryBuilder("user")
  .addSelect("dbo.udfFindTotalQty(user.id)", "user_qty")
  .getManyAndCount();
```

Note: Alias follows `tableName_columnName` convention (e.g., `user_qty`).

## Key takeaway

A virtual column plus a `tableName_columnName` alias makes a UDF result readable as a normal entity property.
