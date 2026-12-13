---
title: "std.json"
---

导入方式：`import json from "std.json"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func parse(text: string) -> any

func stringify(value: any) -> string

func isValid(text: string) -> bool

func parseValue(text: string) -> JsonValue

func stringifyValue(value: JsonValue) -> string

func object() -> JsonValue

func objectGet(value: JsonValue, key: string) -> JsonValue

func objectHas(value: JsonValue, key: string) -> bool

func objectKeys(value: JsonValue) -> [string]

func objectSet(value: JsonValue, key: string, replacement: JsonValue) -> JsonValue

func objectRemove(value: JsonValue, key: string) -> JsonValue

func objectGetString(value: JsonValue, key: string) -> string

func objectGetInteger(value: JsonValue, key: string) -> int

func objectGetBool(value: JsonValue, key: string) -> bool

func objectGetObject(value: JsonValue, key: string) -> JsonValue

func nodeType(value: JsonValue) -> string
```

## 接口说明（英文）

### `parse`

Parse JSON into dynamic VJ values. Invalid input is a runtime error.

### `stringify`

Serialize JSON-compatible VJ values, preserving object insertion order.

### `isValid`

Return whether the complete input is one valid JSON document.

### `parseValue`

Parse JSON into the recursive, statically checked JSON value type. Invalid input is a runtime error.

### `stringifyValue`

Serialize a recursively typed JSON value.

### `object`

Construct an empty typed JSON object.

### `objectGet`

Read the last matching typed JSON object field. Ordered fields are retained by parsing, key enumeration and serialization, including duplicate names.

### `objectHas`

Test a typed JSON object field.

### `objectKeys`

Return typed JSON object keys.

### `objectSet`

Set a typed JSON object field and return the updated object.

### `objectRemove`

Remove a typed JSON object field and return the updated object.

### `objectGetString`

Read a string field from a JSON object, returning an empty string when the field is absent or has another JSON type.

### `objectGetInteger`

Read an integer field from a JSON object, returning zero when absent or when the field has another JSON type.

### `objectGetBool`

Read a boolean field from a JSON object, returning false when absent or when the field has another JSON type.

### `objectGetObject`

Read a nested object field. Non-object values map to an empty object.

### `nodeType`

Return the stable JSON node kind used by diagnostics and framework code.
