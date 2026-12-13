---
title: "std.httpRouter"
---

导入方式：`import httpRouter from "std.httpRouter"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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
