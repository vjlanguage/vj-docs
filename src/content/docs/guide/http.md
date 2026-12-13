---
title: "HTTP server"
sidebar:
  order: 8
---

Use `std.http.serve` to bind a local address and handle requests asynchronously. Run this program in a terminal and visit `http://127.0.0.1:18080/`; the response body is `Hello, VJ!`. Stop the server with Ctrl+C.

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
