---
title: "std.compression"
---

Compression. Import this module with `import compression from "std.compression"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func inflate(bytes: Bytes, encoding: string, limitBytes: int) -> Inflation
```

## Usage notes

### `inflate`

Inflate gzip, zlib-wrapped deflate, Brotli, Zstandard, or identity data up to the byte limit. Status is 0 on success, 400 for invalid input, 413 over the limit, or 415 for an unknown encoding.


## Re-exported types

- `Inflation` — [std.compressionTypes](../compressiontypes/)
