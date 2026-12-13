---
title: "Dynamic objects (development)"
sidebar:
  order: 3
---

> This tutorial describes a development build. The published v1.0.0-rc.2 release does not include `std.object`.

Use `std.object` for string-keyed dynamic values. A key with a `null` value is still present; use `has` to distinguish it from a missing key. This example prints `VJ`.

```vj
import io from "std.io"
import object from "std.object"

func main() -> int {
    let settings = object.create()
    let _ = object.set(settings, "name", "VJ")
    let _ = object.set(settings, "note", null)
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
