---
title: "Async functions"
sidebar:
  order: 7
---

Calling an `async` function returns a `Task<T>`, where `T` is the function's declared return type. An asynchronous entry point can await that task. This example prints `Hello, async VJ!`.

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
