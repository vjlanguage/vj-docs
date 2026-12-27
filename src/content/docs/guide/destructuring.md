---
title: "Array destructuring"
sidebar:
  order: 3
---


A destructuring declaration binds elements by position. A trailing `...rest` binds a new array containing the remaining values. The example checks that the rest array is independent of later changes to the original, and prints `6` and `2`.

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

## Match a prefix

A `match` arm with `...tail` accepts arrays with at least the given prefix length. A shorter array moves to the next arm. This example prints `15`.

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

## Destructure in a loop

A `for ... in` loop can bind a pattern for each array element. This example uses both a trailing array and a nested pattern, and prints `21`.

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

## Declaration defaults (preview)

Preview: VJ v1.2.0-rc.2 syntax-simplification development builds.
Missing keys and out-of-range elements select a lazy default. Present null,
false, zero and empty strings retain their values. The initializer runs once.
Defaults run in pattern order and can use preceding or outer bindings.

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
