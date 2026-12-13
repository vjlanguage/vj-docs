---
title: "数组操作"
sidebar:
  order: 2
---

使用 `.length` 读取数组元素个数，对可变数组使用 `.append(value)` 追加元素。下标从零开始。示例依次输出 `4` 和 `8`。

```vj
import io from "std.io"
import string from "std.string"
func main() -> int {
    let mut values: [int] = [2, 4, 6]
    values.append(8)
    io.print(string.fromInt(values.length))
    io.print(string.fromInt(values[3]))
    return 0
}
```
