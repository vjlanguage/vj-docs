---
title: "std.io"
---

Text output. Import this module with `import io from "std.io"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func writeError(text: string) -> void

func write(text: string) -> void

func print(text: string) -> void
```
