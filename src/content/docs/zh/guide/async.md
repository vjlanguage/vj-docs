---
title: "异步函数"
sidebar:
  order: 7
---

调用 `async` 函数会返回 `Task<T>`，其中 `T` 是函数声明的返回类型。异步入口可以等待这个任务。示例输出 `Hello, async VJ!`。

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
