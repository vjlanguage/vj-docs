---
title: "std.bytes"
---

Byte sequences. Import this module with `import bytes from "std.bytes"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func fromString(value: string) -> Bytes

func len(value: Bytes) -> int

func at(value: Bytes, index: int) -> int?

func slice(value: Bytes, start: int, end: int) -> Bytes

func startsWith(value: Bytes, prefix: Bytes) -> bool

func contains(value: Bytes, needle: Bytes) -> bool

func containsAsciiIgnoreCase(value: Bytes, needle: string) -> bool
```
