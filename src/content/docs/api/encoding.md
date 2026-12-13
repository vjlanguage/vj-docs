---
title: "std.encoding"
---

Text decoding. Import this module with `import encoding from "std.encoding"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func decode(bytes: Bytes, charset: string) -> string?
```
