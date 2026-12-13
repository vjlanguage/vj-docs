---
title: "std.url"
---

URLs and query parameters. Import this module with `import url from "std.url"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct QueryParameter {
    name: string,
    value: string,
}

func parseQuery(query: string) -> [QueryParameter]

func getAll(parameters: [QueryParameter], name: string) -> [string]

func first(parameters: [QueryParameter], name: string) -> string

func positiveQueryInteger(value: string, fallback: int) -> int

func decodePathSegment(segment: string) -> string?
```
