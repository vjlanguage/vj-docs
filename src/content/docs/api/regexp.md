---
title: "std.regexp"
---

Regular expressions. Import this module with `import regexp from "std.regexp"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func compile(source: string, flags: string) -> RegExp

func exec(expression: RegExp, input: string) -> RegExpMatch?

func lastIndex(expression: RegExp) -> int

func setLastIndex(expression: RegExp, index: int) -> void

func source(expression: RegExp) -> string

func flags(expression: RegExp) -> string
```

## Usage notes

### `compile`

Compile an ECMAScript pattern and flags. Invalid syntax throws a string.

### `exec`

Match against the input. Global and sticky expressions update lastIndex. Positions are UTF-16 code unit offsets. When a match or capture splits a surrogate pair, codeUnits preserves the exact text and the display string uses U+FFFD for each isolated surrogate.

### `lastIndex`

Get the lastIndex shared by all references to this expression.

### `source`

Return the escaped source used by the ECMAScript source property.


## Re-exported types

- `RegExp` — [std.regexpTypes](../regexptypes/)
- `RegExpCapture` — [std.regexpTypes](../regexptypes/)
- `RegExpMatch` — [std.regexpTypes](../regexptypes/)
