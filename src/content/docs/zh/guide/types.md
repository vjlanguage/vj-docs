---
title: "类型与别名"
sidebar:
  order: 2
---

VJ 可以在许多声明中推断值的类型。需要明确类型时，可在 `:` 后添加类型标注。常用类型包括 `int`、`float`、`bool` 和 `string`。

类型别名为已有类型提供另一个名称。下面的 `UserId` 是 `int` 的别名；程序分别输出 `VJ` 和 `42`：

```vj
import io from "std.io"
import string from "std.string"

type UserId = int

func main() -> int {
    let id: UserId = 42
    let active: bool = true
    let name: string = "VJ"
    if active {
        io.print(name)
        io.print(string.fromInt(id))
    }
    return 0
}
```

接下来可以学习[数组](../arrays/)、[结构体](../structs/)、[可空值](../nullable/)和[泛型函数](../generics/)。在 rc.2 中混合整数和浮点数运算前，请查看[已知问题](../../start/known-issues/)。
