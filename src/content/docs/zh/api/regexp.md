---
title: "std.regexp"
---

导入方式：`import regexp from "std.regexp"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func compile(source: string, flags: string) -> RegExp

func exec(expression: RegExp, input: string) -> RegExpMatch?

func lastIndex(expression: RegExp) -> int

func setLastIndex(expression: RegExp, index: int) -> void

func source(expression: RegExp) -> string

func flags(expression: RegExp) -> string
```

## 接口说明

### `compile`

编译 ECMAScript 正则表达式及其标志；语法无效时抛出字符串。

### `exec`

匹配输入。全局和粘性表达式会更新 `lastIndex`；位置使用 UTF-16 代码单元偏移量。当匹配或捕获拆分代理对时，`codeUnits` 保留精确文本，显示字符串对每个孤立代理项使用 U+FFFD。

### `lastIndex`

获取此表达式所有引用共享的 `lastIndex`。

### `source`

返回 ECMAScript `source` 属性使用的转义后源文本。


## 重导出的类型

- `RegExp` — [std.regexpTypes](../regexptypes/)
- `RegExpCapture` — [std.regexpTypes](../regexptypes/)
- `RegExpMatch` — [std.regexpTypes](../regexptypes/)
