---
title: "日期与时间"
sidebar:
  order: 10
---

使用 `std.datetime.formatUtc` 将 Unix 秒数格式化为 UTC 时间。示例输出 `1970-01-01`。

```vj
import io from "std.io"
import datetime from "std.datetime"

func main() -> int {
    io.print(datetime.formatUtc(0, "%Y-%m-%d"))
    return 0
}
```
