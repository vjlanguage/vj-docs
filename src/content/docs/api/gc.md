---
title: "std.gc"
---

Runtime metrics. Import this module with `import gc from "std.gc"`.

The declarations below describe the v1.0.0-rc.3 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func metric(id: int) -> int

func heapBytes() -> int

func peakHeapBytes() -> int

func liveObjects() -> int

func totalAllocatedBytes() -> int

func totalFreedBytes() -> int

func objectsAllocated() -> int

func objectsFreed() -> int

func gcCycles() -> int

func totalGcTimeUs() -> int

func lastGcTimeUs() -> int

func incrementalSteps() -> int

func incrementalCycles() -> int

func totalIncrementalTimeUs() -> int

func isCollecting() -> bool

func allocationRateBytesPerSec() -> int

func rootCount() -> int

func rootStackCount() -> int

func rootGlobalCount() -> int

func rootTempCount() -> int

func rootReturnedCount() -> int

func finalizersInvoked() -> int

func exportReport() -> string
```

## Usage notes

### `exportReport`

Single-line JSON snapshot for benchmarks and bug reports (schema v1).
