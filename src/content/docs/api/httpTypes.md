---
title: "std.httpTypes"
---

HTTP types. Import this module with `import httpTypes from "std.httpTypes"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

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

## Usage notes

### `ServerConfig`

A host name or IPv4/IPv6 literal and TCP port for an HTTP listener.

### `ServerHandle`

Opaque process-local capability for one HTTP listener.

### `ServerAddress`

The actual local IP address of an open HTTP listener.

### `ShutdownResult`

The completed shutdown policy shared by all listener observers.

### `RateLimitDecision`

Atomic result of consuming one request from a fixed-window limit.

### `Header`

One HTTP header field.

### `RequestBodyStream`

Process-local capability for reading the request entity as it arrives.

### `Request`

HTTP request metadata and its buffered body values when body middleware has read the entity.

### `MultipartPart`

One parsed multipart field. File data remains binary.

### `Response`

An HTTP response with a text body, a byte body, or a local file representation.

### `Handler`

A request handler that may suspend before returning a response.

### `ResponseHandle`

Process-local capability for an admitted HTTP response exchange.

### `LiveHandler`

A live handler commits and ends the response through its handle.

### `TransferResult`

File transfer outcome. Status is 0 for completion, 1 for failure, 2 for abort.
