---
title: "std.nodeTypesTypes"
---

Runtime value types. Import this module with `import nodeTypesTypes from "std.nodeTypesTypes"`.

The declarations below describe the v1.1.0 standard library. Names were checked for import with the macOS ARM64 v1.1.0 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct Value {
    token: int,
}
```

## Usage notes

### `Value`

Opaque reference to the original JavaScript value owned by a Node host. Only the Node embedding provider may construct a usable value.
