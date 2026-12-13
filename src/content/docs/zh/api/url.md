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

## 接口说明（英文）

### `QueryParameter`

One decoded query item. Array order and duplicate names are preserved.

### `parseQuery`

Parse a raw form-urlencoded query string, with or without its leading '?'. '+' decodes to a space and percent-encoded bytes decode as UTF-8.

### `getAll`

Return every value for a query name in source order.

### `first`

Return the first value or an empty string when the name is absent. Use getAll to distinguish an absent name from a present empty value.

### `positiveQueryInteger`

Parse one positive decimal query value, or return the supplied fallback. Values follow JavaScript's safe-integer boundary used by the Node contract.

### `decodePathSegment`

Decode one percent-encoded path segment without translating '+'. Malformed escapes or invalid UTF-8 return null.
