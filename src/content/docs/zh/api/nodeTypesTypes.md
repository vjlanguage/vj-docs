---
title: "std.nodeTypesTypes"
---

导入方式：`import nodeTypesTypes from "std.nodeTypesTypes"`。

以下声明对应 v1.1.0 标准库，并已使用 macOS ARM64 v1.1.0 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct Value {
    token: int,
}
```

## 接口说明

### `Value`

指向 Node 宿主持有的原始 JavaScript 值的不透明引用；只有 Node 嵌入提供方可以构造可用值。
