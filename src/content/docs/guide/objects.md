---
title: "Dynamic objects"
sidebar:
  order: 3
---


Use `std.object` for string-keyed dynamic values. A key with a `null` value is still present; use `has` to distinguish it from a missing key. This example prints `VJ`.

```vj
import io from "std.io"
import object from "std.object"

func main() -> int {
    let settings = {name: "VJ", note: null}
    if object.has(settings, "name") {
        io.print(object.get(settings, "name") as string)
    }
    assert(object.has(settings, "note"), "a null value is still present")
    let _ = object.remove(settings, "note")
    assert(!object.has(settings, "note"), "the key was removed")
    return 0
}
```

`object.keys(settings)` returns the keys in insertion order, and `object.keyCount(settings)` returns their count. `object.asObject(value)` converts a dynamic value to an object.

## Computed keys and composition (preview)

Preview: VJ v1.2.0-rc.2 syntax-simplification development builds.
Use `[expression]: value` for a computed string key. Key/value expressions run
once in source order. Spread is shallow; later fields replace earlier values
while retaining insertion order. `object.fromEntries` builds an object from an
ordered array of `ObjectEntry` records.

```vj
import object from "std.object"

func main() -> int {
    let name = "VJ";
    let key = "language";
    let base = {active: true};
    let value = {...base, [key]: name, name};
    assert(object.get(value, "language") == "VJ" && object.get(value, "active") == true,
        "computed keys and ordered shallow composition");
    return 0;
}
```
