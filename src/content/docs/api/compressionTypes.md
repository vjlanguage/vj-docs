---
title: "std.compressionTypes"
---

Compression types. Import this module with `import compressionTypes from "std.compressionTypes"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct Inflation {
    status: int,
    bytes: Bytes,
}
```

## Usage notes

### `Inflation`

The inflated bytes and status. Failed operations return empty bytes.
