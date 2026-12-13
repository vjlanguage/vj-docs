---
title: "std.json"
---

导入方式：`import json from "std.json"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func parse(text: string) -> any

func stringify(value: any) -> string

func isValid(text: string) -> bool

func parseValue(text: string) -> JsonValue

func stringifyValue(value: JsonValue) -> string

func object() -> JsonValue

func objectGet(value: JsonValue, key: string) -> JsonValue

func objectHas(value: JsonValue, key: string) -> bool

func objectKeys(value: JsonValue) -> [string]

func objectSet(value: JsonValue, key: string, replacement: JsonValue) -> JsonValue

func objectRemove(value: JsonValue, key: string) -> JsonValue

func objectGetString(value: JsonValue, key: string) -> string

func objectGetInteger(value: JsonValue, key: string) -> int

func objectGetBool(value: JsonValue, key: string) -> bool

func objectGetObject(value: JsonValue, key: string) -> JsonValue

func nodeType(value: JsonValue) -> string
```
