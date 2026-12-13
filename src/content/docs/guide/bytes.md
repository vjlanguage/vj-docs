---
title: "Working with bytes"
sidebar:
  order: 5
---

Use `std.bytes` when working with binary data. This example converts a string to bytes and prints its byte length, `2`.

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
