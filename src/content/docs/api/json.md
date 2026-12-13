---
title: "std.json"
---

JSON. Import this module with `import json from "std.json"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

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
