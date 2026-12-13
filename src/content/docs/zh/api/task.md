---
title: "std.task"
---

导入方式：`import task from "std.task"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func close<T>(value: Task<T>) -> bool

func isReady<T>(value: Task<T>) -> bool
```

## 接口说明（英文）

### `close`

Release a terminal task handle. Active tasks remain owned by their scope.

### `isReady`

Report whether a task has completed without waiting for it.
