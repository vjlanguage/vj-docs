---
title: "Exceptions and cleanup"
sidebar:
  order: 4
---

Use `try` and `catch` to handle a thrown failure. A `finally` block runs after the handled failure. This example catches a failure from another function and prints `caught` followed by `cleanup`.

```vj
import io from "std.io"

func fail() -> void {
    throw "failure"
}

func main() -> int {
    try {
        fail()
    } catch (error) {
        io.print("caught")
    } finally {
        io.print("cleanup")
    }
    return 0
}
```
