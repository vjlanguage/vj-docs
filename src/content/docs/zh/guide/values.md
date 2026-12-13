---
title: "变量与数组"
sidebar:
  order: 2
---

使用 `let` 声明变量；需要重新赋值时使用 `let mut`。类型标注可明确指定变量类型。数组下标从零开始，示例分别输出 `7` 和 `4`。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let count: int = 3
    let mut total = 4
    total = total + count
    let values: [int] = [2, 4, 6]
    io.print(string.fromInt(total))
    io.print(string.fromInt(values[1]))
    return 0
}
```
