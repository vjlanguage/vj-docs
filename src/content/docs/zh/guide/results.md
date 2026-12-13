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
