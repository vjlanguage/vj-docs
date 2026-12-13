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

## 接口说明（英文）

### `getProperty`

Read a property using JavaScript property lookup, including inherited properties and accessors. This operation requires a Node embedding host.

### `callMethod`

Call a JavaScript method with its original receiver and argument array. The operation requires a Node embedding host and returns a Node-backed value.

### `callFunction`

Calls a Node-backed function without a receiver and passes the supplied Node-backed argument array. The embedding host owns invocation semantics.

### `toString`

Convert the wrapped JavaScript value using JavaScript String(value) semantics. This operation requires a Node embedding host.

### `fromJson`

Parse a JSON value into a reference owned by the current Node host. The operation requires a Node embedding host.

### `setProperty`

Assign a Node-backed property using JavaScript Reflect.set semantics. A rejected assignment throws a TypeError. The operation requires a Node embedding host.

### `createDictionary`

Create a mutable object with no prototype.

### `isObject`

Report whether the wrapped value is a non-null JavaScript object.

### `copyProperties`

Apply JavaScript Object.assign(target, source) and return target.

### `loadViewEngine`

Resolve a Node view module by its extension and return its __express engine. The Node embedding host performs the require() and validates the export.

### `callFunctionWithCallback`

Call a Node-style error-first callback function and return its result after the callback completes. The arguments value must be a JavaScript array.

### `stringify`

Serialize a Node-backed value with JavaScript JSON.stringify semantics. Throws when JavaScript JSON.stringify does not produce a string.

### `typeOf`

Return the JavaScript typeof result without coercing or enumerating value.

### `logError`

Schedule the native Node error log after the current event-loop turn.

### `truncateNumber`

Truncate a JavaScript Number toward zero and return the resulting Node value. The operation requires a JavaScript number and a Node embedding host.


## 重导出的类型

- `Value` — [std.nodeTypesTypes](../nodetypestypes/)
