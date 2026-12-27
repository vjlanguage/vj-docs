---
title: "std.json"
---

导入方式：`import json from "std.json"`。

以下声明对应 v1.1.0 标准库，并已使用 macOS ARM64 v1.1.0 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `parse`

将 JSON 解析为动态 VJ 值；无效输入会产生运行时错误。

### `stringify`

序列化与 JSON 兼容的 VJ 值，并保留对象字段的插入顺序。

### `isValid`

判断整个输入是否为一个有效的 JSON 文档。

### `parseValue`

将 JSON 解析为递归的静态检查 JSON 值类型；无效输入会产生运行时错误。

### `stringifyValue`

序列化递归类型的 JSON 值。

### `object`

构造一个空的类型化 JSON 对象。

### `objectGet`

读取类型化 JSON 对象中最后一个匹配的字段。解析、键枚举和序列化保留字段顺序，包括重复名称。

### `objectHas`

检查类型化 JSON 对象是否包含指定字段。

### `objectKeys`

返回类型化 JSON 对象的键。

### `objectSet`

设置类型化 JSON 对象的字段并返回更新后的对象。

### `objectRemove`

移除类型化 JSON 对象的字段并返回更新后的对象。

### `objectGetString`

读取 JSON 对象的字符串字段；字段不存在或类型不符时返回空字符串。

### `objectGetInteger`

读取 JSON 对象的整数字段；字段不存在或类型不符时返回零。

### `objectGetBool`

读取 JSON 对象的布尔字段；字段不存在或类型不符时返回 `false`。

### `objectGetObject`

读取嵌套对象字段；非对象值映射为空对象。

### `nodeType`

返回用于诊断和框架代码的稳定 JSON 节点类型。

## 语法简化预览

VJ v1.2.0-rc.2 开发版本新增以下 API，与上面的 v1.1.0 声明分开列出。

```vj
func decode<T>(value: JsonValue, defaults: JsonValue? = null) -> Result<T, string>
func objectFind(value: JsonValue, key: string) -> Option<JsonValue>
func findPath(value: JsonValue, keys: [string]) -> Option<JsonValue>
func withDefaults(value: JsonValue, defaults: JsonValue) -> JsonValue
```

`decode` 按目标类型检查值，并在错误中提供字段或数组下标路径。`objectFind`
和 `findPath` 区分缺失与显式 null，路径的每一段都按原样作为键名。
`withDefaults` 只填补缺失键，保留已有的 null、false、零和空字符串。
参见 [JSON 指南](../../guide/json/)。
