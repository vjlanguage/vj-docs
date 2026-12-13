---
title: "字符串"
sidebar:
  order: 3
---

导入 `std.string` 使用字符串操作。示例去掉首尾空格并输出 `VJ LANGUAGE`。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```
