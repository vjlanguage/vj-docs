---
title: "std.env"
---

Environment variables. Import this module with `import env from "std.env"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func get(name: string) -> string

func lookup(name: string) -> string?

func has(name: string) -> bool

func require(name: string) -> Result<string, string>

func set(name: string, value: string) -> void

func remove(name: string) -> bool

func generation() -> int
```

## Usage notes

### `get`

Read an environment variable, returning an empty string when it is absent.

### `lookup`

Read an environment variable while preserving missing-versus-empty state.

### `has`

Return whether a variable is present, including an explicitly empty value.

### `require`

Read a required variable while preserving an explicitly empty value. Returns `Result::Err` when the variable is absent.

### `set`

Set a value in this VJ process's environment snapshot.

### `remove`

Remove a value and report whether it was present.

### `generation`

Return the process-environment mutation generation for cache invalidation.
