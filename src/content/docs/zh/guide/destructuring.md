---
title: "数组解构（开发中）"
sidebar:
  order: 3
---

> 本教程介绍开发版功能。已发布的 macOS ARM64 v1.0.0-rc.2 无法编译数组解构声明。

解构声明按位置绑定数组元素。末尾的 `...rest` 将剩余元素绑定为新数组。示例检查原数组后续修改不会影响尾部数组，并依次输出 `6` 和 `2`。

```vj
import io from "std.io"
import string from "std.string"
func main() -> int {
    let mut values = [2, 4, 6, 8]
    let [first, second, ...rest] = values
    values[2] = 9
    assert(first == 2, "first binding")
    assert(second == 4, "second binding")
    assert(rest.length == 2, "rest length")
    assert(rest[0] == 6, "rest value is independent")
    let [a, b] = [1, 3]
    assert(a + b == 4, "fixed array pattern")
    let [head, ...empty] = [7]
    assert(head == 7 && empty.length == 0, "empty rest")
    let [[nested], ...remaining] = [[11], [12]]
    assert(nested == 11 && remaining[0][0] == 12, "nested pattern")
    io.print(string.fromInt(first + second))
    io.print(string.fromInt(rest.length))
    return 0
}
```
