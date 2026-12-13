---
title: "环境变量"
sidebar:
  order: 11
---

`std.env` 读取和更新 VJ 进程的环境快照。示例设置变量并输出 `hello`。如果需要区分不存在与空值，请使用 `lookup`。

```vj
import io from "std.io"
import env from "std.env"

func main() -> int {
    env.set("VJ_EXAMPLE", "hello")
    io.print(env.get("VJ_EXAMPLE"))
    return 0
}
```
