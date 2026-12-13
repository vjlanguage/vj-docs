---
title: "模块与导入"
sidebar:
  order: 8
---

VJ 文件可以通过 `std.*` 名称导入标准库模块，再通过本地别名访问其导出成员。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```

示例中 `string` 是本地别名，`std.string` 是模块路径。可在 [API 索引](../../api/)查看参考页面。
