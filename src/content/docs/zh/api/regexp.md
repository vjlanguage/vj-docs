---
title: "std.regexp"
---

导入方式：`import regexp from "std.regexp"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func compile(source: string, flags: string) -> RegExp

func exec(expression: RegExp, input: string) -> RegExpMatch?

func lastIndex(expression: RegExp) -> int

func setLastIndex(expression: RegExp, index: int) -> void

func source(expression: RegExp) -> string

func flags(expression: RegExp) -> string
```
