---
title: "std.fs"
---

File system. Import this module with `import fs from "std.fs"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func entryDirectory() -> string

func currentDirectory() -> string

func absolutePath(path: string) -> string

func canonicalize(path: string) -> string

func exists(path: string) -> bool

func metadata(path: string) -> FileMetadata

func isFile(path: string) -> bool

func isDirectory(path: string) -> bool

func createDirectory(path: string) -> bool

func writeBytes(path: string, contents: Bytes) -> bool

func writeBytesNew(path: string, contents: Bytes) -> bool

func removeFile(path: string) -> bool

func readText(path: string) -> string

func existsAsync(path: string) -> Task<bool>

func isFileAsync(path: string) -> Task<bool>

func isDirectoryAsync(path: string) -> Task<bool>

func createDirectoryAsync(path: string) -> Task<bool>

func writeBytesAsync(path: string, contents: Bytes) -> Task<bool>

func writePrivateBytesAsync(path: string, contents: Bytes) -> Task<bool>

func writeBytesNewAsync(path: string, contents: Bytes) -> Task<bool>

func removeFileAsync(path: string) -> Task<bool>

func commitFileAsync(path: string) -> Task<bool>

func tryLockAsync(path: string) -> Task<bool>

func unlockAsync(path: string) -> Task<bool>
```
