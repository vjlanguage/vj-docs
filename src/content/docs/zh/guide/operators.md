---
title: "运算符"
sidebar:
  order: 3
---

算术运算符包括 `+`、`-`、`*`、`/` 和 `%`。当操作数都是整数时，`/` 得到整数商，`%` 得到余数。`>`、`==` 等比较运算符返回布尔值；`&&` 用于组合布尔条件。

下面的示例分别输出 `11`、`5`、`24`、`2` 和 `2`：

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let sum = 8 + 3
    let difference = 8 - 3
    let product = 8 * 3
    let quotient = 8 / 3
    let remainder = 8 % 3
    if sum > 10 && difference == 5 {
        io.print(string.fromInt(sum))
        io.print(string.fromInt(difference))
        io.print(string.fromInt(product))
        io.print(string.fromInt(quotient))
        io.print(string.fromInt(remainder))
    }
    return 0
}
```

可以使用括号明确运算顺序。进行除法或取余前，请检查除数。rc.2 中位运算、幂运算、混合数值运算和除法错误的限制见[已知问题](../../start/known-issues/)。
