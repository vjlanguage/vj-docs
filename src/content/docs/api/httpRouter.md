---
title: "std.httpRouter"
---

HTTP routing. Import this module with `import httpRouter from "std.httpRouter"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct PathParameter {
    name: string,
    value: string,
}

type RouteHandler = func(Request, [PathParameter]) -> Task<Response>

type Middleware = func(Handler) -> Handler

struct Route {
    method: string,
    pattern: string,
    handler: RouteHandler,
}

func parameter(parameters: [PathParameter], name: string) -> string

func serve(config: ServerConfig, routes: [Route]) -> Task<void>

func serveWithMiddleware( config: ServerConfig, routes: [Route], middleware: [Middleware], ) -> Task<void>
```

## Usage notes

### `PathParameter`

One named value extracted from a dynamic path segment.

### `RouteHandler`

A VJ-owned handler receives the matched path parameters as owned values.

### `Middleware`

Wrap a complete request handler with reusable request/response behavior.

### `Route`

One method and path pattern mapping owned by the VJ application.

### `parameter`

Return one path parameter or an empty string when the name is absent. Matched parameter segments cannot be empty, so the absence value is unique.

### `serve`

Compile and run a VJ-owned method and path-pattern table through HTTP.

### `serveWithMiddleware`

Compile routes, wrap the complete router in middleware, and serve HTTP. Middleware is listed outermost-first and applies to both matched routes and router-generated responses such as 404s.
