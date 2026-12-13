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

## 参数默认值

参数可以指定默认值。调用时省略该参数，函数就使用默认值；传入实参则使用实参。下面的程序依次输出 `Hello, VJ!` 和 `Hello, Ada!`。

```vj
import io from "std.io"

func greet(name: string = "VJ") -> string {
    return `Hello, ${name}!`
}

func main() -> int {
    io.print(greet())
    io.print(greet("Ada"))
    return 0
}
```
