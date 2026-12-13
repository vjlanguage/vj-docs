---
title: "Conditions and loops"
sidebar:
  order: 2
---

Use `if` to choose a branch. This program prints `positive`.

```vj
import io from "std.io"

func describe(value: int) -> string {
    if value > 0 {
        return "positive"
    }
    return "zero or negative"
}

func main() -> int {
    io.print(describe(42))
    return 0
}
```

A `while` loop repeats while its condition holds:

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let mut total = 0
    let mut index = 1
    while index <= 3 {
        total = total + index
        index = index + 1
    }
    io.print(string.fromInt(total))
    return 0
}
```
