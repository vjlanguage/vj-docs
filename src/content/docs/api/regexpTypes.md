---
title: "std.regexpTypes"
---

Regular expression types. Import this module with `import regexpTypes from "std.regexpTypes"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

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
