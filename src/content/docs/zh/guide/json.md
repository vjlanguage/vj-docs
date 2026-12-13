---
title: "JSON"
sidebar:
  order: 4
---

使用 `std.json` 校验输入、解析数据并读取字符串属性。示例输出 `VJ`。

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
