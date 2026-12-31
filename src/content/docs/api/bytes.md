---
title: "std.bytes"
---

Byte sequences. Import this module with `import bytes from "std.bytes"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func fromString(value: string) -> Bytes

func len(value: Bytes) -> int

func at(value: Bytes, index: int) -> int?

func slice(value: Bytes, start: int, end: int) -> Bytes

func startsWith(value: Bytes, prefix: Bytes) -> bool

func contains(value: Bytes, needle: Bytes) -> bool

func containsAsciiIgnoreCase(value: Bytes, needle: string) -> bool

func concat(left: Bytes, right: Bytes) -> Bytes
```

## Usage notes

### `fromString`

Encode a string as its UTF-8 byte sequence.

### `len`

Return the number of bytes in the sequence.

### `at`

Read one byte as an integer in 0..255, or null when the index is outside the sequence.

### `slice`

Copy a half-open byte range. Invalid ranges fail at the host boundary.

### `startsWith`

Report whether the byte sequence begins with the given prefix.

### `contains`

Report whether the byte sequence contains the given bytes.

### `containsAsciiIgnoreCase`

Search bytes for an ASCII text needle without requiring the payload to be UTF-8.

### `concat`

Join two byte sequences without decoding partial UTF-8 chunks.
