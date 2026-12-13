---
title: "std.dbTypes"
---

导入方式：`import dbTypes from "std.dbTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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

## 接口说明（英文）

### `Database`

Opaque process-local capability for an open SQLite pool.

### `Transaction`

A transaction capability pinned to one connection from its database pool.

### `SqlValue`

A SQLite value detached from its connection and row lifetime.
