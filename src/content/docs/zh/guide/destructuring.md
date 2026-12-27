---
title: "数组解构"
sidebar:
  order: 3
---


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

## 匹配数组前缀

带 `...tail` 的 `match` 分支可匹配长度不小于指定前缀的数组；数组太短时会尝试下一个分支。示例输出 `15`。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let total = match [4, 5, 6] {
        [head, ...tail] => head + tail[0] + tail[1],
        _ => 0,
    }
    let empty = match [4] {
        [head, ...tail] => tail.length,
        _ => -1,
    }
    let short = match [4] {
        [a, b, ...tail] => -1,
        _ => 7,
    }
    let literal = match [3, 8] {
        [4, ...tail] => -1,
        [3, ...tail] => tail[0],
        _ => 0,
    }
    assert(total == 15 && empty == 0 && short == 7 && literal == 8, "array rest match")
    io.print(string.fromInt(total))
    return 0
}
```

## 在循环中解构

`for ... in` 循环可以对数组的每个元素进行模式绑定。这个示例同时使用尾部数组和嵌套模式，输出 `21`。

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let mut total = 0
    for [head, ...tail] in [[1, 2, 3], [4, 5, 6]] {
        total = total + head + tail[0] + tail[1]
    }
    let mut nestedTotal = 0
    for [[first, ...rest], last] in [[[1, 2], [3]], [[4, 5], [6]]] {
        nestedTotal = nestedTotal + first + rest[0] + last[0]
    }
    assert(total == 21 && nestedTotal == 21, "iteration destructuring")
    io.print(string.fromInt(total))
    return 0
}
```

## 声明解构的默认值（预览）

预览：VJ v1.2.0-rc.2 语法简化开发版本。
缺失键或越界数组元素才会触发惰性默认值。已有的 null、false、零和空字符串
会被保留。初始化表达式只运行一次；默认值按模式顺序运行，可引用前面的绑定或外层变量。

```vj
func main() -> int {
    let settings = {present: null, retries: 0};
    let {name = "VJ", present = "fallback", retries = 3} = settings;
    let [first = 7] = [];
    assert(name == "VJ" && present == null && retries == 0 && first == 7,
        "only absent fields and array elements select defaults");
    return 0;
}
```
