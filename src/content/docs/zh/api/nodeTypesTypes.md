---
title: "std.nodeTypesTypes"
---

导入方式：`import nodeTypesTypes from "std.nodeTypesTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct Value {
    token: int,
}
```

## 接口说明（英文）

### `Value`

Opaque reference to the original JavaScript value owned by a Node host. Only the Node embedding provider may construct a usable value.
