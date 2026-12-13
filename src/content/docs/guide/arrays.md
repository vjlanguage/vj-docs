---
title: "Arrays"
sidebar:
  order: 2
---

Read an array’s element count with `.length` and add an element with `.append(value)` on a mutable array. Indices start at zero. This example prints `4`, then `8`.

```vj
import io from "std.io"
import string from "std.string"
func main() -> int {
    let mut values: [int] = [2, 4, 6]
    values.append(8)
    io.print(string.fromInt(values.length))
    io.print(string.fromInt(values[3]))
    return 0
}
```
