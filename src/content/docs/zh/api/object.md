---
title: "std.object"
---

使用 `import object from "std.object"` 操作以字符串为键的动态对象。

## 导出声明

```vj
func create() -> object
func asObject(value: any) -> object
func set(obj: object, key: string, value: any) -> bool
func get(obj: object, key: string) -> any
func has(obj: object, key: string) -> bool
func remove(obj: object, key: string) -> bool
func keys(obj: object) -> [string]
func keyCount(obj: object) -> int
```

## 使用说明

`create` 创建对象，`asObject` 转换动态值。`set`、`get`、`has` 和 `remove` 操作单个键。使用 `has` 区分不存在的键和值为 `null` 的键。`keys` 按插入顺序返回键；`keyCount` 返回键的数量。参见[动态对象教程](../../guide/objects/)。
