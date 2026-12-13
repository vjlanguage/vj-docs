---
title: "可空值"
sidebar:
  order: 4
---

类型后加 `?` 表示该值可以为 `null`。`??` 运算符在值为 null 时提供默认值。示例输出 `unknown`。

```vj
import io from "std.io"

func lookup(found: bool) -> string? {
    if found { return "VJ" }
    return null
}

func main() -> int {
    let name = lookup(false) ?? "unknown"
    io.print(name)
    return 0
}
```
