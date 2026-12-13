---
title: "Functions and values"
sidebar:
  order: 1
---

A function declares parameters, a return type, and a body. Use `let` to bind a value. This example prints `42`.

```vj
import io from "std.io"
import string from "std.string"

func add(a: int, b: int) -> int {
    return a + b
}

func main() -> int {
    let result = add(20, 22)
    io.print(string.fromInt(result))
    return 0
}
```

## Default parameter values

A parameter can have a default value. When the caller omits it, the function uses that value; an explicit argument takes its place. This program prints `Hello, VJ!` and `Hello, Ada!`.

```vj
import io from "std.io"

func greet(name: string = "VJ") -> string {
    return `Hello, ${name}!`
}

func main() -> int {
    io.print(greet())
    io.print(greet("Ada"))
    return 0
}
```

## Variadic parameters

A final `any...` parameter accepts zero or more arguments. Cast it to `[any]` to iterate over the values; this example expects each argument to be an integer. It prints `0` and `42`.

```vj
import io from "std.io"
import string from "std.string"

func sum(values: any...) -> int {
    let items = values as [any]
    let mut total = 0
    for item in items {
        total = total + (item as int)
    }
    return total
}

func main() -> int {
    io.print(string.fromInt(sum()))
    io.print(string.fromInt(sum(12, 30)))
    return 0
}
```
