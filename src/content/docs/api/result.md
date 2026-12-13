---
title: "std.result"
---

Result and optional types. Import this module with `import result from "std.result"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
enum Option<T> {
    None,
    Some(T)
}

enum Result<T, E> {
    Ok(T),
    Err(E)
}
```

## Usage notes

### `Option`

Canonical tagged values for expected absence and recoverable failure. The enum declaration is the representation: the first field is the stable discriminant and the optional tuple payload is the sole owned value for that variant.
