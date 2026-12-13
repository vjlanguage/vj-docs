---
title: "Environment variables"
sidebar:
  order: 11
---

`std.env` reads and updates the VJ process environment snapshot. This example sets a value and prints `hello`. Use `lookup` when you must distinguish a missing variable from an empty one.

```vj
import io from "std.io"
import env from "std.env"

func main() -> int {
    env.set("VJ_EXAMPLE", "hello")
    io.print(env.get("VJ_EXAMPLE"))
    return 0
}
```
