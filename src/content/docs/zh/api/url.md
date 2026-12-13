---
title: "std.url"
---

导入方式：`import url from "std.url"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct QueryParameter {
    name: string,
    value: string,
}

func parseQuery(query: string) -> [QueryParameter]

func getAll(parameters: [QueryParameter], name: string) -> [string]

func first(parameters: [QueryParameter], name: string) -> string

func positiveQueryInteger(value: string, fallback: int) -> int

func decodePathSegment(segment: string) -> string?
```
