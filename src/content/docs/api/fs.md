---
title: "std.fs"
---

File system. Import this module with `import fs from "std.fs"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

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

## Usage notes

### `entryDirectory`

Return the directory containing the source file passed to `vj run`.

### `currentDirectory`

Return the process working directory captured when the process host starts.

### `absolutePath`

Make a path absolute relative to the process working directory without resolving symlinks.

### `canonicalize`

Resolve a path through the filesystem, following symlinks and requiring it to exist.

### `exists`

Check whether a filesystem entry exists, propagating errors other than not-found.

### `metadata`

Query file kind, byte length, and optional modification timestamps together.

### `isFile`

Check whether a path resolves to a regular file. Missing paths return false.

### `isDirectory`

Check whether a path resolves to a directory. Missing paths return false.

### `createDirectory`

Create one directory. Existing directories count as success; parents are not created.

### `writeBytes`

Write the complete byte sequence, creating or replacing the file.

### `writeBytesNew`

Create a new file exclusively and write its complete byte sequence.

### `removeFile`

Remove a regular-file or symbolic-link entry. Missing paths count as success; directories and other non-file entries return false.

### `readText`

Read a regular UTF-8 text file, propagating filesystem failures.

### `writePrivateBytesAsync`

Atomically replace a file with owner-only read and write permissions.

### `commitFileAsync`

Mark a scope-owned newly-created file as durable after its host-side commit.

### `tryLockAsync`

Try to acquire an exclusive advisory lock without waiting. The execution scope owns the lock.

### `unlockAsync`

Release the current scope's lock. Keep the lock file in place so processes share one inode.


## Re-exported types

- `FileMetadata` — [std.fsTypes](../fstypes/)
