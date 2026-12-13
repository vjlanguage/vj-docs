---
title: "Lambda 与函数值"
sidebar:
  order: 4
---

函数可以接收其他函数作为参数。示例向 `apply` 传入一个 lambda 并输出 `42`。

```vj
import io from "std.io"
import string from "std.string"

func apply(value: int, transform: func(int) -> int) -> int {
    return transform(value)
}

func main() -> int {
    let doubled = apply(21, (value: int) => value * 2)
    io.print(string.fromInt(doubled))
    return 0
}
```
