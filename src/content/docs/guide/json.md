---
title: "Working with JSON"
sidebar:
  order: 4
---

Use `std.json` to validate input, parse a value, and read a string property. This example prints `VJ`.

```vj
import io from "std.io"
import json from "std.json"

func main() -> int {
    let document = "{\"name\":\"VJ\"}"
    if json.isValid(document) {
        io.print(json.objectGetString(json.parseValue(document), "name"))
    }
    return 0
}
```


## Construct typed JSON

Preview: VJ v1.2.0-rc.2 syntax-simplification development builds.

At a `JsonValue` parameter, return, variable or field boundary, write an object
or array directly. Nested values inherit the JSON context. Same-name properties
use the local binding, and typed arrays convert as a whole:

```vj
import { JsonValue } from "std.jsonValue"
import json from "std.json"

func response(name: string, scores: [int]) -> JsonValue {
    return {name, scores, active: true, note: null}
}

func main() -> int {
    let value = response("VJ", [1, 2])
    assert(json.stringifyValue(value) == "{\"name\":\"VJ\",\"scores\":[1,2],\"active\":true,\"note\":null}", "typed JSON")
    return 0
}
```

Without a JSON or declared record context, `{name: "VJ"}` is a dynamic object.
An explicit record type selects its declared fields and defaults. Use
`{...base, name}` for ordered shallow object composition: later properties
replace earlier values; nested dynamic objects remain shared. Use JSON cloning
when an isolated deep copy is required.

Existing `JsonValue::Object`, `JsonField`, and explicit scalar variants remain
supported. Field lists are useful when repeated keys themselves are part of the
payload. Prefer literals for ordinary unique-key construction.

`json.objectFind(value, key)` returns an `Option<JsonValue>` from one lookup;
`json.findPath(value, ["settings", "name"])` treats each path segment literally.
`json.withDefaults(value, defaults)` fills missing fields only: present null,
false, zero and empty strings retain their values. Defaults are shallow.

## Decode a typed configuration

Preview: VJ v1.2.0-rc.2 syntax-simplification development builds.

`json.decode<T>` returns `Result<T, string>`. Missing required fields and
incompatible values produce an error with the field/index path. Missing nullable
fields become null. Optional shallow defaults fill missing keys only; unknown
keys are ignored. Validate application-specific keys and domain rules before
decoding when required. The `try` expression propagates an error from a Result
function with the same error type.

```vj
import { Result } from "std.result"
import json from "std.json"

struct Settings { name: string; retries: int; note: string?; }

func readSettings(text: string) -> Result<Settings, string> {
    let defaults = json.parseValue("{\"retries\":3}");
    let settings = try json.decode<Settings>(json.parseValue(text), defaults);
    return Result::Ok(settings);
}

func main() -> int {
    let result = readSettings("{\"name\":\"VJ\"}");
    match result {
        Result::Ok(settings) => {
            assert(settings.name == "VJ" && settings.retries == 3 && settings.note == null,
                "decode uses missing-field defaults and optional absence");
        },
        Result::Err(error) => { throw error; }
    }
    return 0;
}
```
