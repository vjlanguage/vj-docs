---
title: "字符串"
sidebar:
  order: 3
---

导入 `std.string` 使用字符串操作。示例去掉首尾空格并输出 `VJ LANGUAGE`。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```

## 遍历字符

> 这个开发版示例按 Unicode 标量遍历字符串，每次得到一个字符串。空字符串不会执行循环体；程序输出 `OK`。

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
