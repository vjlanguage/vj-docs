---
title: "std.string"
---

导入方式：`import string from "std.string"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `byteLen`

返回 UTF-8 存储长度，单位为字节。

### `scalarLen`

返回字符串中 Unicode 标量的数量。

### `callableName`

返回可调用值的稳定显示名称。

### `len`

返回 Unicode 标量的数量；这是简洁的字符串长度操作。

### `sliceScalars`

按 Unicode 标量位置截取半开区间 `[start, end)`。

### `substring`

按 Unicode 标量位置截取字符串，这是该操作的另一种库名称。

### `concatParts`

通过一次分配连接多个字符串片段。

### `allAsciiIn`

当 `value` 的每个字节都是 ASCII 且出现在 `allowed` 中时返回 `true`。该操作适用于协议标记和标识符，不适用于一般 Unicode 文本。

### `indexOf`

返回匹配项的 Unicode 标量位置；未找到时返回 `-1`。

### `fromInt`

将有符号整数格式化为十进制字符串，不添加依赖区域设置的分隔符。
