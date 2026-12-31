---
title: "std.httpRouter"
---

导入方式：`import httpRouter from "std.httpRouter"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `PathParameter`

从动态路径段提取的一个具名值。

### `RouteHandler`

VJ 应用持有的处理函数以自有值接收匹配到的路径参数。

### `Middleware`

包装完整请求处理函数，提供可复用的请求和响应处理行为。

### `Route`

VJ 应用持有的一条 HTTP 方法与路径模式映射。

### `parameter`

返回指定路径参数；名称不存在时返回空字符串。匹配的参数段不能是空字符串，因此可以用空值表示不存在。

### `serve`

编译 VJ 应用持有的方法与路径模式表，并通过 HTTP 运行。

### `serveWithMiddleware`

编译路由，用中间件包装完整路由器并提供 HTTP 服务。中间件按从最外层到最内层的顺序列出，同时作用于匹配路由和路由器生成的响应，例如 404。
