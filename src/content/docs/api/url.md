---
title: "std.url"
---

URLs and query parameters. Import this module with `import url from "std.url"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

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

## Usage notes

### `QueryParameter`

One decoded query item. Array order and duplicate names are preserved.

### `parseQuery`

Parse a raw form-urlencoded query string, with or without its leading '?'. '+' decodes to a space and percent-encoded bytes decode as UTF-8.

### `getAll`

Return every value for a query name in source order.

### `first`

Return the first value or an empty string when the name is absent. Use getAll to distinguish an absent name from a present empty value.

### `positiveQueryInteger`

Parse one positive decimal query value, or return the supplied fallback. Values follow JavaScript's safe-integer boundary used by the Node contract.

### `decodePathSegment`

Decode one percent-encoded path segment without translating '+'. Malformed escapes or invalid UTF-8 return null.
