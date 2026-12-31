---
title: "std.dbTypes"
---

导入方式：`import dbTypes from "std.dbTypes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `Database`

指向已打开 SQLite 连接池的进程内不透明能力句柄。

### `Transaction`

绑定到数据库连接池中一个连接的事务能力句柄。

### `SqlValue`

不依赖连接和结果行生命周期的独立 SQLite 值。
