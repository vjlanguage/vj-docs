---
title: "动态对象"
sidebar:
  order: 3
---


使用 `std.object` 操作以字符串为键的动态值。值为 `null` 的键仍然存在，可通过 `has` 将它与缺失的键区分开。示例输出 `VJ`。

```vj
import io from "std.io"
import object from "std.object"

func main() -> int {
    let settings = {name: "VJ", note: null}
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

## 计算属性名与组合（预览）

预览：VJ v1.2.0-rc.2 语法简化开发版本。
用 `[表达式]: 值` 创建计算得到的字符串键，键和值的表达式按源码顺序各执行一次。
展开为浅拷贝，后面的属性覆盖已有值并保留插入顺序。`object.fromEntries` 可将
有序的 `ObjectEntry` 数组转换为对象。

```vj
import object from "std.object"

func main() -> int {
    let name = "VJ";
    let key = "language";
    let base = {active: true};
    let value = {...base, [key]: name, name};
    assert(object.get(value, "language") == "VJ" && object.get(value, "active") == true,
        "computed keys and ordered shallow composition");
    return 0;
}
```
