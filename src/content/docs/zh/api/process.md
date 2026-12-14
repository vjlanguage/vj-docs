---
title: "std.process"
---

导入方式：`import process from "std.process"`。

以下声明对应 v1.0.0-rc.3 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
type UncaughtExceptionHandler = func(any, string) -> void

func onUncaughtException(handler: UncaughtExceptionHandler) -> bool
```

## 接口说明

### `onUncaughtException`

为分离的事件循环回调失败添加监听器。监听器按注册顺序运行，接收原始抛出值和 Node 事件来源。
