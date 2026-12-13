---
title: "接口"
sidebar:
  order: 5
---

接口声明类型可以实现的行为。将实现该接口的值赋给接口变量后，可以通过接口调用方法。示例输出 `Hello, VJ`。

```vj
import io from "std.io"

interface Speaker {
    func speak() -> string;
}

struct Dog {
    name: string
}

impl Speaker for Dog {
    func speak(self: Dog) -> string {
        return "Hello, " + self.name
    }
}

func main() -> int {
    let dog = Dog { name: "VJ" }
    let speaker: Speaker = dog
    io.print(speaker.speak())
    return 0
}
```
