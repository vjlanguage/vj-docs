---
title: "Working with strings"
sidebar:
  order: 3
---

Import `std.string` for string operations. This example trims spaces and prints `VJ LANGUAGE`.

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```
