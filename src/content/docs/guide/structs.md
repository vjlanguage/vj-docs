---
title: "Structs"
sidebar:
  order: 2
---

A struct groups named fields in a type. Construct a value with its type name and access fields with a dot. The example prints `7`.

```vj
import io from "std.io"
import string from "std.string"

struct Point {
    x: int
    y: int
}

func main() -> int {
    let point = Point { x: 3, y: 4 }
    io.print(string.fromInt(point.x + point.y))
    return 0
}
```

## Methods

An `impl` block defines methods for a type. The receiver parameter gives the method access to the value. This example prints `7`.

```vj
import io from "std.io"
import string from "std.string"

struct Point {
    x: int
    y: int
}

impl Point {
    func sum(self: Point) -> int {
        return self.x + self.y
    }
}

func main() -> int {
    let point = Point { x: 3, y: 4 }
    io.print(string.fromInt(point.sum()))
    return 0
}
```
