---
title: "结构体"
sidebar:
  order: 2
---

结构体将带名称的字段组合为一个类型。使用类型名创建值，并用点号访问字段。示例输出 `7`。

```vj
import io from "std.io"
import string from "std.string"

struct Point {
    x: int
    y: int
}

func main() -> int {
    let point = Point { x: 3, y: 4 }
    io.print(string.fromInt(point.x + point.y))
    return 0
}
```

## 方法

使用 `impl` 块为类型定义方法。接收者参数使方法能够访问该值。示例输出 `7`。

```vj
import io from "std.io"
import string from "std.string"

struct Point {
    x: int
    y: int
}

impl Point {
    func sum(self: Point) -> int {
        return self.x + self.y
    }
}

func main() -> int {
    let point = Point { x: 3, y: 4 }
    io.print(string.fromInt(point.sum()))
    return 0
}
```

## 匹配结构体字段

> 本例使用开发版。第一个分支将字段与字面量比较，第二个分支把字段绑定到 `y`。断言通过时程序没有输出。

```vj
struct Point { x: int, y: int }

func main() -> int {
    let point = Point { x: 3, y: 9 }
    let value = match point {
        Point { x: 4, y } => -1,
        Point { x: 3, y } => y,
        _ => 0,
    }
    let sum = match point {
        Point { x: left, y: right } => left + right,
        _ => 0,
    }
    assert(value == 9 && sum == 12, "record field patterns")
    return 0
}
```
