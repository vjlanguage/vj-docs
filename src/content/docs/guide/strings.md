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

## Iterate over characters

> This development-build example visits each Unicode scalar value as a string. The empty string produces no iterations; the program prints `OK`.

```vj
import io from "std.io"

func main() -> int {
    let mut count = 0
    let mut joined = ""
    for character in "A界😀" {
        count = count + 1
        joined = joined + character
    }
    let mut emptyCount = 0
    for character in "" { emptyCount = emptyCount + 1 }
    let mut selected = ""
    for character in "A界😀" {
        if character == "界" { continue }
        if character == "😀" { break }
        selected = selected + character
    }
    assert(count == 3 && joined == "A界😀" && emptyCount == 0 && selected == "A", "string scalar iteration")
    io.print("OK")
    return 0
}
```
