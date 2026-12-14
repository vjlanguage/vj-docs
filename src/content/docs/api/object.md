---
title: "std.object"
---

Use `import object from "std.object"` to work with string-keyed dynamic objects.

## Exported declarations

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

## Usage notes

`create` creates an object and `asObject` converts a dynamic value. `set`, `get`, `has`, and `remove` work with individual keys. Use `has` to distinguish a missing key from a key whose value is `null`. `keys` returns insertion order; `keyCount` returns the number of keys. See the [dynamic object tutorial](../../guide/objects/).
