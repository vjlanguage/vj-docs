---
title: "std.result"
---

导入方式：`import result from "std.result"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `Option`

表示可能不存在的值。`Option::Some(value)` 包含一个值，`Option::None` 表示没有值。使用模式匹配分别处理这两种情况。

### `Result`

表示可能成功或失败的操作。`Result::Ok(value)` 包含成功结果，`Result::Err(error)` 包含错误。可在[可恢复的结果](../../guide/results/)中查看可运行示例。
