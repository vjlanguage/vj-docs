---
title: "std.regexpTypes"
---

Regular expression types. Import this module with `import regexpTypes from "std.regexpTypes"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct RegExp {
    token: int,
}

struct RegExpCapture {
    name: string,
    value: string?,
    start: int?,
    end: int?,
    codeUnits: [int]?,
}

struct RegExpMatch {
    text: string,
    start: int,
    end: int,
    captures: [RegExpCapture],
    codeUnits: [int]?,
}

enum RegExpCompilation {
    Compiled(RegExp),
    Invalid(string),
}
```

## Usage notes

### `RegExp`

Process-local RegExp with an independent execution cursor.

### `RegExpCapture`

Capture group in declaration order. Unnamed groups have an empty name.

### `RegExpMatch`

Full matched text, its half-open UTF-16 span, and the capture groups.
