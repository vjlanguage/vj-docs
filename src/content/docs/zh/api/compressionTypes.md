---
title: "std.compressionTypes"
---

导入方式：`import compressionTypes from "std.compressionTypes"`。

以下声明对应 v1.0.0-rc.4 标准库，并已使用 macOS ARM64 rc.4 候选包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct Inflation {
    status: int,
    bytes: Bytes,
}
```

## 接口说明

### `Inflation`

解压后的字节和状态；操作失败时返回空字节序列。
