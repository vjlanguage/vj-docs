---
title: "std.eventLoop"
---

Event loop. Import this module with `import eventLoop from "std.eventLoop"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func nextTick(work: func() -> void) -> bool

func externalCompletion<T>(pending: Task<T>) -> Task<T>

func externalCallback(work: func() -> void) -> bool

func nextTickAndWait(work: func() -> void) -> Task<void>
```

## Usage notes

### `nextTick`

Schedule work on the nextTick queue, before Promise jobs.

### `externalCompletion`

Mark this Task wait to resume on the completion callback's current-stack lane, before queued nextTicks.

### `externalCallback`

Schedule work from an external completion callback on the current stack lane. Detached callback failures are delivered to std.process uncaught handlers.

### `nextTickAndWait`

Schedule work as a nextTick callback and complete the returned Task after it runs.
