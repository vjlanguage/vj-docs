---
title: "std.fsTypes"
---

导入方式：`import fsTypes from "std.fsTypes"`。

以下声明对应 v1.0.0-rc.4 标准库，并已使用 macOS ARM64 rc.4 候选包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct FileMetadata {
    isFile: bool,
    isDirectory: bool,
    length: int,
    modifiedUnixSeconds: int?,
    modifiedUnixMilliseconds: int?,
}
```

## 接口说明

### `FileMetadata`

独立于主机操作的规范文件系统元数据。
