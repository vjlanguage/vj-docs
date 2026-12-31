---
title: "std.string"
---

Strings. Import this module with `import string from "std.string"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func byteLen(value: string) -> int

func scalarLen(value: string) -> int

func callableName(value: any) -> string

func len(value: string) -> int

func sliceScalars(value: string, start: int, end: int) -> string

func substring(value: string, start: int, end: int) -> string

func concat(left: string, right: string) -> string

func concatParts(parts: [string]) -> string

func indexOfFrom(value: string, needle: string, start: int) -> int

func allAsciiIn(value: string, allowed: string) -> bool

func trim(value: string) -> string

func hasText(value: string) -> bool

func toLower(value: string) -> string

func toUpper(value: string) -> string

func contains(value: string, needle: string) -> bool

func startsWith(value: string, prefix: string) -> bool

func endsWith(value: string, suffix: string) -> bool

func indexOf(value: string, needle: string) -> int

func replace(value: string, needle: string, replacement: string) -> string

func split(value: string, delimiter: string) -> [string]

func fromInt(value: int) -> string
```

## Usage notes

### `byteLen`

Return the UTF-8 storage length in bytes.

### `scalarLen`

Return the number of Unicode scalar values in the string.

### `callableName`

Return a stable display name for a callable value.

### `len`

Return the number of Unicode scalar values. Kept as the concise string length operation.

### `sliceScalars`

Slice by Unicode scalar positions using a half-open [start, end) range.

### `substring`

Slice by Unicode scalar positions using the established library spelling.

### `concatParts`

Concatenate string parts in one allocation.

### `allAsciiIn`

Return true when every byte in value is ASCII and occurs in allowed. This is intended for protocol tokens and identifiers, not Unicode text.

### `indexOf`

Return a Unicode scalar position or -1 when the needle is absent.

### `fromInt`

Format a signed integer in base ten without locale-dependent separators.
