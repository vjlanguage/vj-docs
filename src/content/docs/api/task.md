---
title: "std.task"
---

Tasks. Import this module with `import task from "std.task"`.

The declarations below describe the v1.1.0 standard library. Names were checked for import with the macOS ARM64 v1.1.0 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func close<T>(value: Task<T>) -> bool

func isReady<T>(value: Task<T>) -> bool
```

## Usage notes

### `close`

Release a terminal task handle. Active tasks remain owned by their scope.

### `isReady`

Report whether a task has completed without waiting for it.
