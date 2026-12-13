---
title: "std.result"
---

导入方式：`import result from "std.result"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
enum Option<T> {
    None,
    Some(T)
}

enum Result<T, E> {
    Ok(T),
    Err(E)
}
```

## 接口说明（英文）

### `Option`

Canonical tagged values for expected absence and recoverable failure. The enum declaration is the representation: the first field is the stable discriminant and the optional tuple payload is the sole owned value for that variant.
