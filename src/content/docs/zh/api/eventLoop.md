---
title: "std.eventLoop"
---

导入方式：`import eventLoop from "std.eventLoop"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func nextTick(work: func() -> void) -> bool

func externalCompletion<T>(pending: Task<T>) -> Task<T>

func externalCallback(work: func() -> void) -> bool

func nextTickAndWait(work: func() -> void) -> Task<void>
```

## 接口说明（英文）

### `nextTick`

Schedule work on the nextTick queue, before Promise jobs.

### `externalCompletion`

Mark this Task wait to resume on the completion callback's current-stack lane, before queued nextTicks.

### `externalCallback`

Schedule work from an external completion callback on the current stack lane. Detached callback failures are delivered to std.process uncaught handlers.

### `nextTickAndWait`

Schedule work as a nextTick callback and complete the returned Task after it runs.
