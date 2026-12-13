---
title: "std.nodeTypes"
---

Runtime values. Import this module with `import nodeTypes from "std.nodeTypes"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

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
