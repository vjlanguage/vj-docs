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

## 接口说明（英文）

### `compile`

Compile an ECMAScript pattern and flags. Invalid syntax throws a string.

### `exec`

Match against the input. Global and sticky expressions update lastIndex. Positions are UTF-16 code unit offsets. When a match or capture splits a surrogate pair, codeUnits preserves the exact text and the display string uses U+FFFD for each isolated surrogate.

### `lastIndex`

Get the lastIndex shared by all references to this expression.

### `source`

Return the escaped source used by the ECMAScript source property.


## 重导出的类型

- `RegExp` — [std.regexpTypes](../regexptypes/)
- `RegExpCapture` — [std.regexpTypes](../regexptypes/)
- `RegExpMatch` — [std.regexpTypes](../regexptypes/)
