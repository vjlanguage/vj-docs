---
title: "std.io"
---

Text output. Import this module with `import io from "std.io"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func writeError(text: string) -> void

func write(text: string) -> void

func print(text: string) -> void
```

## Usage notes

### `writeError`

Write a diagnostic to standard error without adding a newline.

### `write`

Write text to the process standard output without adding a newline.

### `print`

Write text to the process standard output followed by a newline.
