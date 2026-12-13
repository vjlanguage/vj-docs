---
title: "异常与清理"
sidebar:
  order: 4
---

使用 `try` 和 `catch` 处理抛出的错误。处理后会执行 `finally` 代码块。示例捕获另一个函数抛出的错误，依次输出 `caught` 和 `cleanup`。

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
