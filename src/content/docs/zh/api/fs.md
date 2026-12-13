---
title: "std.fs"
---

导入方式：`import fs from "std.fs"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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
