---
title: "std.httpRouter"
---

HTTP routing. Import this module with `import httpRouter from "std.httpRouter"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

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
