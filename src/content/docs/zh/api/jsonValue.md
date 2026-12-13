---
title: "std.jsonValue"
---

导入方式：`import jsonValue from "std.jsonValue"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
enum JsonValue {
    Null,
    Bool(bool),
    Integer(int),
    Float(float),
    String(string),
    Array([JsonValue]),
    Object([JsonField])
}

struct JsonField {
    key: string,
    value: JsonValue
}

struct JsonObject {
    token: int
}
```

## 接口说明（英文）

### `JsonValue`

Recursive JSON values exposed by the standard library.

### `JsonField`

One insertion-ordered JSON object property.

### `JsonObject`

Opaque component-owned object used by the dynamic JSON API.
