---
title: "函数与值"
sidebar:
  order: 1
---

函数包含参数、返回类型和函数体。使用 `let` 绑定值；这个示例输出 `42`。

```vj
import io from "std.io"
import string from "std.string"

func add(a: int, b: int) -> int {
    return a + b
}

func main() -> int {
    let result = add(20, 22)
    io.print(string.fromInt(result))
    return 0
}
```
