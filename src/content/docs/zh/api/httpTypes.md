---
title: "std.httpTypes"
---

导入方式：`import httpTypes from "std.httpTypes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct ServerConfig {
    host: string,
    port: int,
    maxRequestBodyBytes: int,
    /// Time a persistent socket stays idle after a response, in milliseconds.
    keepAliveTimeout: int = 5000,
    /// Additional idle time before the transport closes a persistent socket.
    keepAliveTimeoutBuffer: int = 1000,
}

struct ServerHandle {
    token: int,
}

struct ServerAddress {
    address: string,
    family: string,
    port: int,
}

enum ShutdownResult {
    Drained,
    DeadlineExceeded,
}

struct RateLimitDecision {
    allowed: bool,
    remaining: int,
    retryAfterMilliseconds: int,
}

struct Header {
    name: string,
    value: string,
}

struct RequestBodyStream { token: int }

struct Request {
    method: string,
    path: string,
    query: string,
    headers: [Header],
    body: string,
    bodyBytes: Bytes,
    multipartParts: [MultipartPart],
    multipartError: string?,
    remoteAddress: string,
    isSecure: bool,
    url: string,
    rawHeaders: [string],
    rawTrailers: [string],
    httpVersion: string,
    httpVersionMajor: int,
    httpVersionMinor: int,
    bodyStreamToken: int = 0,
    /// Original Node IncomingMessage when the request came from the Node host.
    nodeRequest: Value? = null,
}

struct MultipartPart {
    fieldName: string,
    fileName: string?,
    contentType: string?,
    text: string?,
    bytes: Bytes,
}

struct Response {
    status: int,
    headers: [Header],
    body: string,
    bodyBytes: Bytes? = null,
    filePath: string = "",
    // 将临时文件的所有权转交给 HTTP 传输层。
    removeFileAfterOpen: bool = false,
}

type Handler = func(Request) -> Task<Response>

struct ResponseHandle {
    token: int,
}

type LiveHandler = func(Request, ResponseHandle) -> Task<void>

struct TransferResult {
    status: int,
    httpStatus: int,
    error: string,
    headersSent: bool,
}
```

## 接口说明

### `ServerConfig`

HTTP 监听器使用的主机名或 IPv4/IPv6 字面地址及 TCP 端口。

### `ServerHandle`

指向单个 HTTP 监听器的进程内不透明能力句柄。

### `ServerAddress`

已打开 HTTP 监听器的实际本地 IP 地址。

### `ShutdownResult`

所有监听器观察者共享的已完成关闭策略。

### `RateLimitDecision`

从固定窗口限额中原子消耗一次请求后的结果。

### `Header`

一个 HTTP 头字段。

### `RequestBodyStream`

用于在请求实体到达时读取数据的进程内能力句柄。

### `Request`

HTTP 请求元数据，以及请求体中间件读取实体后缓冲的请求体值。

### `MultipartPart`

一个解析后的 multipart 字段；文件数据保持为二进制。

### `Response`

带文本响应体、字节响应体或本地文件表示的 HTTP 响应。

### `Handler`

可以在返回响应前挂起的请求处理函数。

### `ResponseHandle`

用于已接纳 HTTP 响应交互的进程内能力句柄。

### `LiveHandler`

实时处理函数通过句柄提交并结束响应。

### `TransferResult`

文件传输结果：状态 `0` 表示完成，`1` 表示失败，`2` 表示中止。
