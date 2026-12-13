---
title: "密码学摘要"
sidebar:
  order: 12
---

`std.crypto.sha256Hex` 返回 UTF-8 文本的小写 SHA-256 摘要。示例输出 `hello` 的摘要。

```vj
import io from "std.io"
import crypto from "std.crypto"

func main() -> int {
    io.print(crypto.sha256Hex("hello"))
    return 0
}
```
