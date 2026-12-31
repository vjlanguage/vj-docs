---
title: "std.datetime"
---

导入方式：`import datetime from "std.datetime"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func formatUtc(unixSeconds: int, format: string) -> string

func parseUtc(value: string, format: string) -> int?
```

## 接口说明

### `formatUtc`

按运行时兼容 strftime 的格式，将 Unix 秒数格式化为 UTC 时间。

### `parseUtc`

解析 UTC 日期时间；输入或格式无效时返回 `null`。
