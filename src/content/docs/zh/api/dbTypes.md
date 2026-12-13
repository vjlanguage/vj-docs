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
