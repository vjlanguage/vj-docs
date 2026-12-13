---
title: "异步函数"
sidebar:
  order: 7
---

异步入口可以等待 `async` 函数。示例输出 `Hello, async VJ!`。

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
