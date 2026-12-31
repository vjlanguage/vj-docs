---
title: "std.bytes"
---

导入方式：`import bytes from "std.bytes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func fromString(value: string) -> Bytes

func len(value: Bytes) -> int

func at(value: Bytes, index: int) -> int?

func slice(value: Bytes, start: int, end: int) -> Bytes

func startsWith(value: Bytes, prefix: Bytes) -> bool

func contains(value: Bytes, needle: Bytes) -> bool

func containsAsciiIgnoreCase(value: Bytes, needle: string) -> bool

func concat(left: Bytes, right: Bytes) -> Bytes
```

## 接口说明

### `fromString`

将字符串编码为 UTF-8 字节序列。

### `len`

返回序列中的字节数。

### `at`

读取一个字节并返回 0 到 255 之间的整数；索引越界时返回 `null`。

### `slice`

复制半开区间内的字节；无效范围会在主机调用边界报错。

### `startsWith`

判断字节序列是否以指定前缀开头。

### `contains`

判断字节序列是否包含指定字节。

### `containsAsciiIgnoreCase`

在字节序列中忽略 ASCII 大小写搜索文本，无需整个序列是 UTF-8。

### `concat`

无需解码不完整的 UTF-8 字节片段，即可拼接两个字节序列。
