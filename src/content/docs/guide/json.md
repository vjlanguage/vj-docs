---
title: "Working with JSON"
sidebar:
  order: 4
---

Use `std.json` to validate input, parse a value, and read a string property. This example prints `VJ`.

```vj
import io from "std.io"
import json from "std.json"

func main() -> int {
    let document = "{\"name\":\"VJ\"}"
    if json.isValid(document) {
        io.print(json.objectGetString(json.parseValue(document), "name"))
    }
    return 0
}
```
