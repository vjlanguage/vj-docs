---
title: "std.jsonValue"
---

JSON value types. Import this module with `import jsonValue from "std.jsonValue"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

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

## Usage notes

### `JsonValue`

Recursive JSON values exposed by the standard library.

### `JsonField`

One insertion-ordered JSON object property.

### `JsonObject`

Opaque component-owned object used by the dynamic JSON API.
