---
title: "HTTP 服务"
sidebar:
  order: 8
---

使用 `std.http.serve` 绑定本地地址并异步处理请求。在终端中运行程序，然后访问 `http://127.0.0.1:18080/`，响应内容为 `Hello, VJ!`。按 Ctrl+C 停止服务。

```vj
import http from "std.http"
import { Request, Response, ServerConfig } from "std.http"

async func reply(request: Request) -> Response {
    return Response { status: 200, headers: [], body: "Hello, VJ!" }
}

async func main() -> int {
    await http.serve(ServerConfig { host: "127.0.0.1", port: 18080, maxRequestBodyBytes: 1024 }, reply)
    return 0
}
```

## 管理监听器

需要主动关闭监听器时，可以使用 `http.listen`。端口 `0` 表示由操作系统分配可用端口。示例输出 `listening` 后关闭监听器。

```vj
import http from "std.http"
import { Request, Response, ServerConfig } from "std.http"
import io from "std.io"

async func reply(request: Request) -> Response {
    return Response { status: 200, headers: [], body: "Hello, VJ!" }
}

async func main() -> int {
    let server = await http.listen(ServerConfig { host: "127.0.0.1", port: 0, maxRequestBodyBytes: 1024 }, reply)
    if server.listening() { io.print("listening") }
    let _ = await server.close()
    return 0
}
```
