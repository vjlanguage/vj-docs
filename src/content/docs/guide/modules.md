---
title: "Modules and imports"
sidebar:
  order: 8
---

A VJ file can import a standard library module by its `std.*` name. The imported alias is used to access exported members.

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```

In this example `string` is the local alias and `std.string` is the module path. See [the API index](../../api/) for available reference pages.
