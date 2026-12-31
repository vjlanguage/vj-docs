---
title: "std.clock"
---

Clocks. Import this module with `import clock from "std.clock"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func now() -> int

func unixTimeMilliseconds() -> int

func monotonicTimeMilliseconds() -> int

async func sleep(milliseconds: int) -> void
```

## Usage notes

### `now`

Return Unix time in whole seconds.

### `unixTimeMilliseconds`

Return Unix time in milliseconds for timestamps and external protocols.

### `monotonicTimeMilliseconds`

Return elapsed process time in milliseconds from an unspecified origin.

### `sleep`

Suspend the current async task for at least the requested duration.
