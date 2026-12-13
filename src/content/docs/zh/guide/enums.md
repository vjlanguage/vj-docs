---
title: "枚举与模式匹配"
sidebar:
  order: 4
---

枚举定义带名称的不同分支，分支可以携带值。使用 `match` 处理各分支并绑定其数据。示例输出 `Hello, VJ!`。

```vj
import io from "std.io"

enum Message {
    Empty,
    Text(string),
}

func main() -> int {
    let message = Message::Text("Hello, VJ!")
    match message {
        Message::Empty => { io.print("empty") },
        Message::Text(text) => { io.print(text) },
    }
    return 0
}
```
