---
title: "std.eventLoop"
---

Event loop. Import this module with `import eventLoop from "std.eventLoop"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func nextTick(work: func() -> void) -> bool

func externalCompletion<T>(pending: Task<T>) -> Task<T>

func externalCallback(work: func() -> void) -> bool

func nextTickAndWait(work: func() -> void) -> Task<void>
```
