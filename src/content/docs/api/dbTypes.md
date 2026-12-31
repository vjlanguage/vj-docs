---
title: "std.dbTypes"
---

Database types. Import this module with `import dbTypes from "std.dbTypes"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct Database {
    token: int,
}

struct Transaction {
    token: int,
}

enum SqlValue {
    Null,
    Bool(bool),
    Integer(int),
    Float(float),
    String(string),
}
```

## Usage notes

### `Database`

Opaque process-local capability for an open SQLite pool.

### `Transaction`

A transaction capability pinned to one connection from its database pool.

### `SqlValue`

A SQLite value detached from its connection and row lifetime.
