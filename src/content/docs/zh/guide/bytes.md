---
title: "字节数据"
sidebar:
  order: 5
---

使用 `std.bytes` 处理二进制数据。示例将字符串转为字节并输出长度 `2`。

```vj
import io from "std.io"
import bytes from "std.bytes"
import string from "std.string"

func main() -> int {
    let data = bytes.fromString("VJ")
    io.print(string.fromInt(bytes.len(data)))
    return 0
}
```
