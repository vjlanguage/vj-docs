---
title: "std.process"
---

导入方式：`import process from "std.process"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
type UncaughtExceptionHandler = func(any, string) -> void

func onUncaughtException(handler: UncaughtExceptionHandler) -> bool
```

## 接口说明（英文）

### `onUncaughtException`

Add a listener for failures from detached event-loop callbacks. Listeners run in registration order and receive the original thrown value and the Node event origin.
