---
title: "std.encoding"
---

Text decoding. Import this module with `import encoding from "std.encoding"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func decode(bytes: Bytes, charset: string) -> string?
```

## Usage notes

### `decode`

Decode text, replacing malformed Unicode and stripping one initial BOM. Supports UTF-8, UTF-16, UTF-16LE, UTF-16BE, Latin-1, and Windows-1252. Returns null for an unknown charset.
