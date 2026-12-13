---
title: "Generic functions"
sidebar:
  order: 4
---

Declare a type parameter in angle brackets to write a function that works with more than one type. Here `identity<int>` returns the integer `42`.

```vj
import io from "std.io"
import string from "std.string"

func identity<T>(value: T) -> T {
    return value
}

func main() -> int {
    let value = identity<int>(42)
    io.print(string.fromInt(value))
    return 0
}
```
