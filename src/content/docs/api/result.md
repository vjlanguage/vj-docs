---
title: "std.result"
---

Result and optional types. Import this module with `import result from "std.result"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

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

Represents a value that may be absent. `Option::Some(value)` contains a value; `Option::None` represents absence. Match the variants to handle both cases.

### `Result`

Represents an operation that can succeed or fail. `Result::Ok(value)` contains the successful result; `Result::Err(error)` contains the error. See [Recoverable results](../../guide/results/) for a runnable example.
