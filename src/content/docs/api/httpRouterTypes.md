---
title: "std.httpRouterTypes"
---

HTTP router types. Import this module with `import httpRouterTypes from "std.httpRouterTypes"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct RouteIndex {
    routeCount: int,
}
```

## Usage notes

### `RouteIndex`

Process-local immutable route index. Source fields do not grant authority.
