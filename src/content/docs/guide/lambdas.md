---
title: "Lambdas and function values"
sidebar:
  order: 4
---

Functions can accept other functions as arguments. This example passes a lambda to `apply` and prints `42`.

```vj
import io from "std.io"
import string from "std.string"

func apply(value: int, transform: func(int) -> int) -> int {
    return transform(value)
}

func main() -> int {
    let doubled = apply(21, (value: int) => value * 2)
    io.print(string.fromInt(doubled))
    return 0
}
```
