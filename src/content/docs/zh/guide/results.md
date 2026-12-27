---
title: "可恢复的结果"
sidebar:
  order: 4
---

当成功和失败都是普通返回结果时，可使用 `std.result` 的 `Result<T, E>`，并通过模式匹配分别处理。示例输出 `division by zero`。

```vj
import io from "std.io"
import { Result } from "std.result"

func divide(a: int, b: int) -> Result<int, string> {
    if b == 0 { return Result::Err("division by zero") }
    return Result::Ok(a / b)
}

func main() -> int {
    let answer = divide(12, 0)
    match answer {
        Result::Ok(value) => { io.print("ok") },
        Result::Err(message) => { io.print(message) },
    }
    return 0
}
```

## 向上传递错误（预览）

预览：VJ v1.2.0-rc.2 语法简化开发版本。
`let value = try operation()` 解包标准 `std.result.Result` 的成功值；
错误会从外围的 Result 函数提前返回，两者错误类型必须一致，成功类型可以不同。
可与 [JSON 类型解码](../json/#解码为配置类型) 组合使用。原有显式 match
以及 `try { ... } catch ...` 继续支持。
