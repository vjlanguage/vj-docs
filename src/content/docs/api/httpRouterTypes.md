---
title: "std.httpRouterTypes"
---

HTTP router types. Import this module with `import httpRouterTypes from "std.httpRouterTypes"`.

The declarations below describe the v1.1.0 standard library. Names were checked for import with the macOS ARM64 v1.1.0 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct RouteIndex {
    routeCount: int,
}
```

## Usage notes

### `RouteIndex`

Process-local immutable route index. Source fields do not grant authority.
