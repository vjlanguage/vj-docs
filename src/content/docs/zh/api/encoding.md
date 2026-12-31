---
title: "std.encoding"
---

导入方式：`import encoding from "std.encoding"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func decode(bytes: Bytes, charset: string) -> string?
```

## 接口说明

### `decode`

解码文本，替换格式错误的 Unicode 并移除开头的一个 BOM。支持 UTF-8、UTF-16、UTF-16LE、UTF-16BE、Latin-1 和 Windows-1252；字符集未知时返回 `null`。
