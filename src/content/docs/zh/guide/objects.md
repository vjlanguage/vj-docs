---
title: "动态对象（开发中）"
sidebar:
  order: 3
---

> 本教程介绍开发版功能。已发布的 v1.0.0-rc.2 不包含 `std.object`。

使用 `std.object` 操作以字符串为键的动态值。值为 `null` 的键仍然存在，可通过 `has` 将它与缺失的键区分开。示例输出 `VJ`。

```vj
import io from "std.io"
import object from "std.object"

func main() -> int {
    let settings = object.create()
    let _ = object.set(settings, "name", "VJ")
    let _ = object.set(settings, "note", null)
    if object.has(settings, "name") {
        io.print(object.get(settings, "name") as string)
    }
    assert(object.has(settings, "note"), "a null value is still present")
    let _ = object.remove(settings, "note")
    assert(!object.has(settings, "note"), "the key was removed")
    return 0
}
```

`object.keys(settings)` 按插入顺序返回键，`object.keyCount(settings)` 返回键的数量。`object.asObject(value)` 将动态值转换为对象。
