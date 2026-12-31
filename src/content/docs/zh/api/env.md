---
title: "std.env"
---

导入方式：`import env from "std.env"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func get(name: string) -> string

func lookup(name: string) -> string?

func has(name: string) -> bool

func require(name: string) -> Result<string, string>

func set(name: string, value: string) -> void

func remove(name: string) -> bool

func generation() -> int
```

## 接口说明

### `get`

读取环境变量；变量不存在时返回空字符串。

### `lookup`

读取环境变量，并区分变量不存在与值为空的情况。

### `has`

判断变量是否存在；显式设置为空值的变量也视为存在。

### `require`

读取必需的变量，并保留显式设置的空值；变量不存在时返回 `Result::Err`。

### `set`

在当前 VJ 进程的环境快照中设置变量值。

### `remove`

移除变量，并返回它此前是否存在。

### `generation`

返回进程环境的变更代数，可用于判断缓存是否需要失效。
