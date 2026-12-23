---
title: "std.jsonValue"
---

导入方式：`import jsonValue from "std.jsonValue"`。

以下声明对应 v1.0.0-rc.4 标准库，并已使用 macOS ARM64 rc.4 候选包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `JsonValue`

标准库提供的递归 JSON 值。

### `JsonField`

一个按插入顺序保存的 JSON 对象属性。

### `JsonObject`

动态 JSON API 使用的组件持有的不透明对象。
