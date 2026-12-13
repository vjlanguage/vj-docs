---
title: "std.env"
---

导入方式：`import env from "std.env"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明（英文）

### `get`

Read an environment variable, returning an empty string when it is absent.

### `lookup`

Read an environment variable while preserving missing-versus-empty state.

### `has`

Return whether a variable is present, including an explicitly empty value.

### `require`

Read a required variable while preserving an explicitly empty value.

### `set`

Set a value in this VJ process's environment snapshot.

### `remove`

Remove a value and report whether it was present.

### `generation`

Return the process-environment mutation generation for cache invalidation.
