---
title: "std.clock"
---

导入方式：`import clock from "std.clock"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func now() -> int

func unixTimeMilliseconds() -> int

func monotonicTimeMilliseconds() -> int

async func sleep(milliseconds: int) -> void
```

## 接口说明

### `now`

返回以整秒计的 Unix 时间。

### `unixTimeMilliseconds`

返回以毫秒计的 Unix 时间，可用于时间戳和外部协议。

### `monotonicTimeMilliseconds`

返回从未指定起点开始计量的单调时间，单位为毫秒。

### `sleep`

将当前异步任务暂停至少指定的毫秒数。
