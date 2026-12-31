---
title: "std.compression"
---

导入方式：`import compression from "std.compression"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func inflate(bytes: Bytes, encoding: string, limitBytes: int) -> Inflation
```

## 接口说明

### `inflate`

在字节上限内解压 gzip、zlib 封装的 deflate、Brotli、Zstandard 或 identity 数据。状态 `0` 表示成功，`400` 表示输入无效，`413` 表示超出上限，`415` 表示编码未知。


## 重导出的类型

- `Inflation` — [std.compressionTypes](../compressiontypes/)
