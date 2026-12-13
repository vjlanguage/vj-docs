---
title: "std.env"
---

Environment variables. Import this module with `import env from "std.env"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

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
