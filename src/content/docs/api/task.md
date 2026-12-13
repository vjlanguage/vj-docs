---
title: "std.task"
---

Tasks. Import this module with `import task from "std.task"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func close<T>(value: Task<T>) -> bool

func isReady<T>(value: Task<T>) -> bool
```
