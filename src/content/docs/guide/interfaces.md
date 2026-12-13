---
title: "Interfaces"
sidebar:
  order: 5
---

An interface declares behavior that a type can implement. Assigning an implementing value to the interface lets code call the method through that interface. This example prints `Hello, VJ`.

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
