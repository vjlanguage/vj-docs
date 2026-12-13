---
title: "文件读写"
sidebar:
  order: 6
---

示例向 `note.txt` 写入文本，然后读取并输出。请在允许创建该文件的目录中运行。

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
