---
title: "std.nodeTypes"
---

导入方式：`import nodeTypes from "std.nodeTypes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `getProperty`

使用 JavaScript 属性查找读取属性，包括继承属性和访问器；需要 Node 嵌入宿主。

### `callMethod`

使用原始接收者和参数数组调用 JavaScript 方法；需要 Node 嵌入宿主，并返回由 Node 持有的值。

### `callFunction`

不指定接收者调用 Node 持有的函数，并传入指定的 Node 参数数组；调用语义由嵌入宿主管理。

### `toString`

按 JavaScript `String(value)` 语义转换包装的值；需要 Node 嵌入宿主。

### `fromJson`

将 JSON 值解析为当前 Node 宿主持有的引用；需要 Node 嵌入宿主。

### `setProperty`

按 JavaScript `Reflect.set` 语义设置 Node 持有的属性；赋值被拒绝时抛出 `TypeError`，并且需要 Node 嵌入宿主。

### `createDictionary`

创建没有原型的可变对象。

### `isObject`

判断包装的值是否为非空的 JavaScript 对象。

### `copyProperties`

执行 JavaScript `Object.assign(target, source)` 并返回 `target`。

### `loadViewEngine`

根据扩展名解析 Node 视图模块并返回其 `__express` 引擎；Node 嵌入宿主执行 `require()` 并验证导出。

### `callFunctionWithCallback`

调用 Node 风格的错误优先回调函数，并在回调完成后返回结果；参数值必须是 JavaScript 数组。

### `stringify`

按 JavaScript `JSON.stringify` 语义序列化 Node 持有的值；结果不是字符串时抛出错误。

### `typeOf`

返回 JavaScript `typeof` 的结果，不强制转换或枚举该值。

### `logError`

安排在当前事件循环轮次之后记录原生 Node 错误。

### `truncateNumber`

将 JavaScript Number 向零截断并返回结果对应的 Node 值；需要 JavaScript 数字和 Node 嵌入宿主。


## 重导出的类型

- `Value` — [std.nodeTypesTypes](../nodetypestypes/)
