---
title: "Recoverable results"
sidebar:
  order: 4
---

Use `Result<T, E>` from `std.result` when success and failure are ordinary return values. Match both variants to handle each outcome explicitly. This example prints `division by zero`.

```vj
import io from "std.io"
import { Result } from "std.result"

func divide(a: int, b: int) -> Result<int, string> {
    if b == 0 { return Result::Err("division by zero") }
    return Result::Ok(a / b)
}

func main() -> int {
    let answer = divide(12, 0)
    match answer {
        Result::Ok(value) => { io.print("ok") },
        Result::Err(message) => { io.print(message) },
    }
    return 0
}
```

## Propagate an error (preview)

Preview: VJ v1.2.0-rc.2 syntax-simplification development builds.
`let value = try operation()` unwraps the canonical `std.result.Result` success
payload. An error returns early from the enclosing Result function, which must
use the same error type. Its success type may differ. This composes with typed
JSON decoding as shown in [Working with JSON](../json/#decode-a-typed-configuration).
Existing explicit matches and `try { ... } catch ...` remain supported.
