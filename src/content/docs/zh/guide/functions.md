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

## 可变参数

最后一个参数使用 `any...` 类型时，可以接收零个或多个实参。将它转换为 `[any]` 后可以遍历各个值；本例要求每个实参都是整数，依次输出 `0` 和 `42`。

```vj
import io from "std.io"
import string from "std.string"

func sum(values: any...) -> int {
    let items = values as [any]
    let mut total = 0
    for item in items {
        total = total + (item as int)
    }
    return total
}

func main() -> int {
    io.print(string.fromInt(sum()))
    io.print(string.fromInt(sum(12, 30)))
    return 0
}
```
