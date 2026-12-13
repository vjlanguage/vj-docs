---
title: "std.regexp"
---

Regular expressions. Import this module with `import regexp from "std.regexp"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func compile(source: string, flags: string) -> RegExp

func exec(expression: RegExp, input: string) -> RegExpMatch?

func lastIndex(expression: RegExp) -> int

func setLastIndex(expression: RegExp, index: int) -> void

func source(expression: RegExp) -> string

func flags(expression: RegExp) -> string
```
