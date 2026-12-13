---
title: "Types and aliases"
sidebar:
  order: 2
---

VJ infers the type of a value in many declarations. Add an annotation after `:` when you want to state the type explicitly. Common types include `int`, `float`, `bool` and `string`.

A type alias gives an existing type another name. In this example `UserId` is an alias for `int`. The program prints `VJ` and `42`:

```vj
import io from "std.io"
import string from "std.string"

type UserId = int

func main() -> int {
    let id: UserId = 42
    let active: bool = true
    let name: string = "VJ"
    if active {
        io.print(name)
        io.print(string.fromInt(id))
    }
    return 0
}
```

Continue with [arrays](../arrays/), [structs](../structs/), [nullable values](../nullable/) and [generic functions](../generics/). See [known issues](../../start/known-issues/) before combining integer and floating-point values in rc.2.
