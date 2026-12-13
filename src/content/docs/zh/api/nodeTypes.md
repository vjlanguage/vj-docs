---
title: "std.nodeTypes"
---

导入方式：`import nodeTypes from "std.nodeTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func getProperty(value: Value, key: Value) -> Value

func callMethod(receiver: Value, key: Value, args: Value) -> Value

func callFunction(callback: Value, args: Value) -> Value

func toString(value: Value) -> string

func fromJson(value: string) -> Value

func setProperty(receiver: Value, key: Value, value: Value) -> void

func createDictionary() -> Value

func isObject(value: Value) -> bool

func copyProperties(target: Value, source: Value) -> Value

func loadViewEngine(moduleName: string) -> Value

func callFunctionWithCallback(callback: Value, args: Value) -> Value

func stringify(value: Value) -> string

func typeOf(value: Value) -> string

func logError(value: Value) -> void

func truncateNumber(value: Value) -> Value
```
