---
title: "Nullable values"
sidebar:
  order: 4
---

A type followed by `?` can contain a value or `null`. The `??` operator provides a fallback when the value is null. This example prints `unknown`.

```vj
import io from "std.io"

func lookup(found: bool) -> string? {
    if found { return "VJ" }
    return null
}

func main() -> int {
    let name = lookup(false) ?? "unknown"
    io.print(name)
    return 0
}
```
