---
title: "std.string"
---

导入方式：`import string from "std.string"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func byteLen(value: string) -> int

func scalarLen(value: string) -> int

func callableName(value: any) -> string

func len(value: string) -> int

func sliceScalars(value: string, start: int, end: int) -> string

func substring(value: string, start: int, end: int) -> string

func concat(left: string, right: string) -> string

func concatParts(parts: [string]) -> string

func indexOfFrom(value: string, needle: string, start: int) -> int

func allAsciiIn(value: string, allowed: string) -> bool

func trim(value: string) -> string

func hasText(value: string) -> bool

func toLower(value: string) -> string

func toUpper(value: string) -> string

func contains(value: string, needle: string) -> bool

func startsWith(value: string, prefix: string) -> bool

func endsWith(value: string, suffix: string) -> bool

func indexOf(value: string, needle: string) -> int

func replace(value: string, needle: string, replacement: string) -> string

func split(value: string, delimiter: string) -> [string]

func fromInt(value: int) -> string
```
