---
title: "std.httpTypes"
---

导入方式：`import httpTypes from "std.httpTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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
    // Transfer ownership of a temporary file to the HTTP transport.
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
