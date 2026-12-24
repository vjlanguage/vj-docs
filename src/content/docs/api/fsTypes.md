---
title: "std.fsTypes"
---

File metadata. Import this module with `import fsTypes from "std.fsTypes"`.

The declarations below describe the v1.1.0 standard library. Names were checked for import with the macOS ARM64 v1.1.0 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct FileMetadata {
    isFile: bool,
    isDirectory: bool,
    length: int,
    modifiedUnixSeconds: int?,
    modifiedUnixMilliseconds: int?,
}
```

## Usage notes

### `FileMetadata`

Canonical filesystem metadata, independent of host operations.
