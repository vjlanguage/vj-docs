---
title: "Async functions"
sidebar:
  order: 7
---

An `async` function can be awaited from an asynchronous entry point. This example prints `Hello, async VJ!`.

```vj
import io from "std.io"

async func greet() -> string {
    return "Hello, async VJ!"
}

async func main() -> int {
    let message = await greet()
    io.print(message)
    return 0
}
```
