---
title: "std.datetime"
---

导入方式：`import datetime from "std.datetime"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func formatUtc(unixSeconds: int, format: string) -> string

func parseUtc(value: string, format: string) -> int?
```

## 接口说明（英文）

### `formatUtc`

Format Unix seconds as UTC using the runtime's strftime-compatible format.

### `parseUtc`

Parse a UTC date-time, returning null when input or format is invalid.
