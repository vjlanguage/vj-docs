---
title: "std.eventLoop"
---

导入方式：`import eventLoop from "std.eventLoop"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func nextTick(work: func() -> void) -> bool

func externalCompletion<T>(pending: Task<T>) -> Task<T>

func externalCallback(work: func() -> void) -> bool

func nextTickAndWait(work: func() -> void) -> Task<void>
```

## 接口说明

### `nextTick`

将工作加入 nextTick 队列，在 Promise 任务之前执行。

### `externalCompletion`

标记此 `Task` 等待，使其在完成回调的当前栈通道恢复，并先于排队的 nextTick。

### `externalCallback`

将外部完成回调中的工作安排到当前栈通道；分离回调的失败会交给 `std.process` 未捕获错误处理器。

### `nextTickAndWait`

将工作安排为 nextTick 回调，并在其执行后完成返回的 `Task`。
