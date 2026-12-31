---
title: "std.http"
---

HTTP server and response operations. Import this module with `import http from "std.http"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct Server {
    handle: ServerHandle,
}

async func listen(config: ServerConfig, handler: Handler) -> Server

async func listenNodeTargets(config: ServerConfig, handler: Handler) -> Server

async func listenLiveNodeTargets(config: ServerConfig, handler: LiveHandler) -> Server

func startLiveNodeTargets(config: ServerConfig, handler: LiveHandler) -> Task<ServerHandle>

func liveWriteHead(response: ResponseHandle, status: int, headers: [Header]) -> bool

func readSocketBytes(handle: ServerHandle, id: int) -> Bytes

func writeSocketBytes(handle: ServerHandle, id: int, chunk: Bytes, finish: bool) -> bool

func liveWrite(response: ResponseHandle, bytes: Bytes) -> bool

func liveWaitDrain(response: ResponseHandle) -> Task<void>

func liveEnd(response: ResponseHandle, bytes: Bytes) -> bool

func liveEndWithCallback(response: ResponseHandle, bytes: Bytes) -> Task<Value?>

func liveEndWithHeadAndCallback(response: ResponseHandle, status: int, headers: [Header], bytes: Bytes) -> Task<Value?>

func liveHeadersSent(response: ResponseHandle) -> bool

func liveDestroy(response: ResponseHandle) -> void

func liveSendFile(response: ResponseHandle, file: Response) -> Task<TransferResult>

func liveSend(response: ResponseHandle, status: int, headers: [Header], bytes: Bytes) -> bool

func liveWriteInformation(response: ResponseHandle, status: int, headers: [Header]) -> Task<void>

func liveAddTrailers(response: ResponseHandle, headers: [Header]) -> bool

func liveNext(response: ResponseHandle) -> bool

func liveNextWithHeaders(response: ResponseHandle, status: int, headers: [Header]) -> bool

func liveNextWithError(response: ResponseHandle, responseStatus: int, headers: [Header], errorStatus: int, message: string) -> bool

func readRequestBodyChunk(stream: RequestBodyStream) -> Task<Bytes>

func readRequestBody(stream: RequestBodyStream) -> Task<Bytes>

func readRequestTrailers(stream: RequestBodyStream) -> [string]

func serve(config: ServerConfig, handler: Handler) -> Task<void>

func rateLimitConsume(scope: string, remoteAddress: string, windowMilliseconds: int, maximum: int) -> RateLimitDecision
```

## Usage notes

### `Server`

A bound listener with an application-owned lifetime. The `Server` value provides `listening()`, `address()`, `close()`, `closeWithin(milliseconds)`, and `closed()` methods.

### `startLiveNodeTargets`

Submit the bind before the caller returns, even if it never awaits readiness.

### `liveWriteHead`

Commit status and headers before writing the body.

### `readSocketBytes`

Read bytes from the socket identified by the server handle and socket ID.

### `liveWaitDrain`

Complete after a backpressured live response becomes writable again.

### `liveSend`

Commit status, headers, and a complete body in one operation.

### `liveWriteInformation`

Send an informational response and complete after its bytes are written.

### `liveNext`

Continue an unmatched Node router request through its supplied middleware callback.

### `liveNextWithError`

Forward a live middleware error through the supplied Node next callback.

### `readRequestBodyChunk`

Read the next request entity chunk. An empty Bytes value marks the end of the stream.

### `readRequestBody`

Consume the remaining request entity and resolve after its end.

### `readRequestTrailers`

Read current request trailer fields, preserving original names and duplicates.

### `serve`

Bind a TCP address and dispatch each request to the supplied VJ handler.

### `rateLimitConsume`

Atomically consume one request from a process-local fixed window.


## Re-exported types

- `ServerConfig` — [std.httpTypes](../httptypes/)
- `ServerHandle` — [std.httpTypes](../httptypes/)
- `ServerAddress` — [std.httpTypes](../httptypes/)
- `ShutdownResult` — [std.httpTypes](../httptypes/)
- `RateLimitDecision` — [std.httpTypes](../httptypes/)
- `Header` — [std.httpTypes](../httptypes/)
- `Request` — [std.httpTypes](../httptypes/)
- `RequestBodyStream` — [std.httpTypes](../httptypes/)
- `MultipartPart` — [std.httpTypes](../httptypes/)
- `Response` — [std.httpTypes](../httptypes/)
- `Handler` — [std.httpTypes](../httptypes/)
- `LiveHandler` — [std.httpTypes](../httptypes/)
- `ResponseHandle` — [std.httpTypes](../httptypes/)
- `TransferResult` — [std.httpTypes](../httptypes/)
