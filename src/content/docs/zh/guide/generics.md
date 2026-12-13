---
title: "泛型函数"
sidebar:
  order: 4
---

在尖括号中声明类型参数，可以让函数适用于多种类型。示例中的 `identity<int>` 返回整数 `42`。

```vj
import io from "std.io"
import string from "std.string"

func identity<T>(value: T) -> T {
    return value
}

func main() -> int {
    let value = identity<int>(42)
    io.print(string.fromInt(value))
    return 0
}
```
