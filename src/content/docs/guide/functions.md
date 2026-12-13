---
title: "Functions and values"
sidebar:
  order: 1
---

A function declares parameters, a return type, and a body. Use `let` to bind a value. This example prints `42`.

```vj
import io from "std.io"
import string from "std.string"

func add(a: int, b: int) -> int {
    return a + b
}

func main() -> int {
    let result = add(20, 22)
    io.print(string.fromInt(result))
    return 0
}
```
