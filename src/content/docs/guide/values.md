---
title: "Values and arrays"
sidebar:
  order: 2
---

Variables declared with `let` hold values; use `let mut` when a value must change. Add a type annotation when you want to state the type explicitly. Array indexing starts at zero. The example prints `7` and `4` on separate lines.

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let count: int = 3
    let mut total = 4
    total = total + count
    let values: [int] = [2, 4, 6]
    io.print(string.fromInt(total))
    io.print(string.fromInt(values[1]))
    return 0
}
```
