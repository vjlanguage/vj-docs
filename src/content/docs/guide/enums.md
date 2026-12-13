---
title: "Enums and matching"
sidebar:
  order: 4
---

An enum defines named alternatives; a variant can carry a value. Use `match` to handle each alternative and bind its payload. This example prints `Hello, VJ!`.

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
