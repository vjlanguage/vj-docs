---
title: "std.fs"
---

导入方式：`import fs from "std.fs"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `entryDirectory`

返回传给 `vj run` 的源文件所在目录。

### `currentDirectory`

返回进程宿主启动时记录的工作目录。

### `absolutePath`

以进程工作目录为基准生成绝对路径，不解析符号链接。

### `canonicalize`

通过文件系统解析路径并跟随符号链接；路径必须存在。

### `exists`

检查文件系统条目是否存在；除不存在以外的错误会向上传递。

### `metadata`

一并查询文件类型、字节长度和可选的修改时间戳。

### `isFile`

检查路径是否指向普通文件；路径不存在时返回 `false`。

### `isDirectory`

检查路径是否指向目录；路径不存在时返回 `false`。

### `createDirectory`

创建单个目录。目录已存在时视为成功；不会创建父目录。

### `writeBytes`

写入完整字节序列，创建文件或替换现有文件。

### `writeBytesNew`

以独占方式创建新文件并写入完整字节序列。

### `removeFile`

删除普通文件或符号链接。路径不存在时视为成功；目录和其他非文件条目返回 `false`。

### `readText`

读取普通 UTF-8 文本文件；文件系统错误会向上传递。

### `writePrivateBytesAsync`

原子替换文件，并将读写权限限制为文件所有者。

### `commitFileAsync`

主机端提交后，将当前作用域持有的新建文件标记为持久化。

### `tryLockAsync`

尝试立即获取排他性建议锁，不等待；锁由当前执行作用域持有。

### `unlockAsync`

释放当前作用域的锁。锁文件保留在原处，以便各进程共享同一个 inode。


## 重导出的类型

- `FileMetadata` — [std.fsTypes](../fstypes/)
