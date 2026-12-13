---
title: "std.process"
---

Process hooks. Import this module with `import process from "std.process"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
type UncaughtExceptionHandler = func(any, string) -> void

func onUncaughtException(handler: UncaughtExceptionHandler) -> bool
```

## Usage notes

### `onUncaughtException`

Add a listener for failures from detached event-loop callbacks. Listeners run in registration order and receive the original thrown value and the Node event origin.
