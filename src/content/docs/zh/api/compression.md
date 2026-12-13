---
title: "std.compression"
---

导入方式：`import compression from "std.compression"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func inflate(bytes: Bytes, encoding: string, limitBytes: int) -> Inflation
```

## 接口说明（英文）

### `inflate`

Inflate gzip, zlib-wrapped deflate, Brotli, Zstandard, or identity data up to the byte limit. Status is 0 on success, 400 for invalid input, 413 over the limit, or 415 for an unknown encoding.


## 重导出的类型

- `Inflation` — [std.compressionTypes](../compressiontypes/)
