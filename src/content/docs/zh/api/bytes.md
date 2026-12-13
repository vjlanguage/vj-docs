---
title: "std.bytes"
---

导入方式：`import bytes from "std.bytes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func fromString(value: string) -> Bytes

func len(value: Bytes) -> int

func at(value: Bytes, index: int) -> int?

func slice(value: Bytes, start: int, end: int) -> Bytes

func startsWith(value: Bytes, prefix: Bytes) -> bool

func contains(value: Bytes, needle: Bytes) -> bool

func containsAsciiIgnoreCase(value: Bytes, needle: string) -> bool
```
