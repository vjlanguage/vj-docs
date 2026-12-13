---
title: "模块与导入"
sidebar:
  order: 8
---

VJ 文件可以通过 `std.*` 名称导入标准库模块，再通过本地别名访问其导出成员。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```

示例中 `string` 是本地别名，`std.string` 是模块路径。可在 [API 索引](../../api/)查看参考页面。

要将程序拆分到多个文件中，可在一个文件中导出声明，再通过相对路径导入。将以下文件放在同一目录：

`greetings.vj`

```vj
export func greeting(name: string) -> string {
    return `Hello, ${name}!`
}
```

`main.vj`

```vj
import io from "std.io"
import { greeting } from "./greetings"

func main() -> int {
    io.print(greeting("VJ"))
    return 0
}
```

在该目录运行 `vj run main.vj`，程序输出 `Hello, VJ!`。

## 重新导出

一个模块可以转发另一个模块导出的名称。将以下三个文件放在同一目录：

`greetings.vj`

```vj
export func greeting(name: string) -> string {
    return `Hello, ${name}!`
}
```

`index.vj`

```vj
export { greeting } from "./greetings"
```

`main.vj`

```vj
import io from "std.io"
import { greeting } from "./index"

func main() -> int {
    io.print(greeting("VJ"))
    return 0
}
```

在该目录运行 `vj run main.vj`，程序输出 `Hello, VJ!`。
