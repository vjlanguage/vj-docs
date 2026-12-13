---
title: "条件与循环"
sidebar:
  order: 2
---

使用 `if` 选择分支，这个程序输出 `positive`。

```vj
import io from "std.io"

func describe(value: int) -> string {
    if value > 0 {
        return "positive"
    }
    return "zero or negative"
}

func main() -> int {
    io.print(describe(42))
    return 0
}
```

`while` 在条件成立时重复执行：

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let mut total = 0
    let mut index = 1
    while index <= 3 {
        total = total + index
        index = index + 1
    }
    io.print(string.fromInt(total))
    return 0
}
```
