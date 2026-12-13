---
title: "URL 与查询参数"
sidebar:
  order: 9
---

查询参数解析保留参数顺序，`first` 返回指定名称的第一个值。示例输出 `VJ`。

```vj
import io from "std.io"
import url from "std.url"

func main() -> int {
    let params = url.parseQuery("name=VJ&lang=en")
    io.print(url.first(params, "name"))
    return 0
}
```
