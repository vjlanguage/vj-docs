---
title: "Known issues"
sidebar:
  order: 4
---

## Integer operators in v1.0.0-rc.2

On macOS ARM64, the v1.0.0-rc.2 release accepts bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`) and exponentiation (`**`) during checking, but execution reports that the operator is not implemented. Use an alternative implementation until a release with the fix is available.

Mixed `int` and `float` arithmetic such as `2 + 0.5` also fails during execution lowering on macOS ARM64 rc.2. Use operands of the same numeric type in this release.

An integer division by zero is reported as a runtime failure. In a tested rc.2 macOS ARM64 program, a surrounding `catch` did not intercept that failure; check the divisor before dividing.

## Program arguments in v1.0.0-rc.2

The rc.2 binary standard library does not include `std.args`. Programs using that module require a later release that provides it. The `vj` command's own options remain available through `vj --help`.

## Dynamic objects in v1.0.0-rc.2

The rc.2 binary standard library does not include `std.object`. Its [dynamic object tutorial](../../guide/objects/) describes a development build.

## Array destructuring in v1.0.0-rc.2

On macOS ARM64, an array destructuring declaration such as `let [a, b] = [2, 4]` fails when the program is compiled. Bind elements separately with array indices in this release.
