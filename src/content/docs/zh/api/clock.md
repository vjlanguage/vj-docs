---
title: "std.clock"
---

导入方式：`import clock from "std.clock"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func now() -> int

func unixTimeMilliseconds() -> int

func monotonicTimeMilliseconds() -> int

async func sleep(milliseconds: int) -> void
```

## 接口说明（英文）

### `now`

Return Unix time in whole seconds.

### `unixTimeMilliseconds`

Return Unix time in milliseconds for timestamps and external protocols.

### `monotonicTimeMilliseconds`

Return elapsed process time in milliseconds from an unspecified origin.

### `sleep`

Suspend the current async task for at least the requested duration.
