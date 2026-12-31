---
title: "std.url"
---

导入方式：`import url from "std.url"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `QueryParameter`

一个解码后的查询项；数组保留原始顺序和重复名称。

### `parseQuery`

解析原始表单编码查询字符串，可包含或省略开头的 `?`。`+` 解码为空格，百分号编码的字节按 UTF-8 解码。

### `getAll`

按原始顺序返回指定查询名称的所有值。

### `first`

返回首个值；名称不存在时返回空字符串。使用 `getAll` 可区分名称不存在和存在但值为空。

### `positiveQueryInteger`

将查询值解析为正十进制整数；无法解析时返回指定的默认值。取值范围遵循 Node 契约所用的 JavaScript 安全整数范围。

### `decodePathSegment`

解码一个百分号编码的路径段，不转换 `+`。转义格式错误或 UTF-8 无效时返回 `null`。
