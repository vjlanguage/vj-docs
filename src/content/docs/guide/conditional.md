---
title: "Conditional expressions"
sidebar:
  order: 3
---

A conditional expression selects one of two values. The condition must be boolean; the example prints `yes`.

```vj
import io from "std.io"
func main() -> int {
    let name = true ? "yes" : "no"
    io.print(name)
    return 0
}
```
