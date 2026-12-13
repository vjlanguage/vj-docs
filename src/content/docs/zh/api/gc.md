---
title: "std.gc"
---

导入方式：`import gc from "std.gc"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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

## 接口说明（英文）

### `exportReport`

Single-line JSON snapshot for benchmarks and bug reports (schema v1).
