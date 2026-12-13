---
title: "std.encoding"
---

导入方式：`import encoding from "std.encoding"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func decode(bytes: Bytes, charset: string) -> string?
```

## 接口说明（英文）

### `decode`

Decode text, replacing malformed Unicode and stripping one initial BOM. Supports UTF-8, UTF-16, UTF-16LE, UTF-16BE, Latin-1, and Windows-1252. Returns null for an unknown charset.
