---
title: "Reading and writing files"
sidebar:
  order: 6
---

This example writes a UTF-8 message to `note.txt`, then reads and prints it. Run it in a directory where you intend to create that file.

```vj
import io from "std.io"
import fs from "std.fs"
import bytes from "std.bytes"

func main() -> int {
    if fs.writeBytes("note.txt", bytes.fromString("Hello, file!")) {
        io.print(fs.readText("note.txt"))
    }
    return 0
}
```
