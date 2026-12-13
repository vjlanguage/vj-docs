---
title: "Operators"
sidebar:
  order: 3
---

Arithmetic operators include `+`, `-`, `*`, `/` and `%`. With integer operands, `/` gives an integer quotient and `%` gives the remainder. Comparison operators such as `>` and `==` produce a boolean; `&&` combines boolean conditions.

This example prints `11`, `5`, `24`, `2` and `2` on separate lines:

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

Use parentheses to make the intended order clear. Check a divisor before dividing or taking a remainder. See [known issues](../../start/known-issues/) for rc.2 limitations involving bitwise operators, exponentiation, mixed numeric arithmetic and division errors.
