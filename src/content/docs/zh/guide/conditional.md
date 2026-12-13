---
title: "条件表达式"
sidebar:
  order: 3
---

条件表达式根据布尔条件选择两个值之一。示例输出 `yes`。

```vj
import io from "std.io"
func main() -> int {
    let name = true ? "yes" : "no"
    io.print(name)
    return 0
}
```
