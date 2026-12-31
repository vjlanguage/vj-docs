---
title: "std.httpRouterTypes"
---

HTTP router types. Import this module with `import httpRouterTypes from "std.httpRouterTypes"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct RouteIndex {
    routeCount: int,
}
```

## Usage notes

### `RouteIndex`

Process-local immutable route index. Source fields do not grant authority.
