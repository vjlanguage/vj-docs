---
title: "std.http"
---

导入方式：`import http from "std.http"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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

## 接口说明

### `Server`

已绑定的监听器，其生命周期由应用管理。`Server` 提供 `listening()`、`address()`、`close()`、`closeWithin(milliseconds)` 和 `closed()` 方法。

### `startLiveNodeTargets`

在调用方返回前提交绑定，即使调用方从未等待就绪。

### `liveWriteHead`

在写入响应体之前提交状态码和响应头。

### `readSocketBytes`

从服务器句柄和套接字 ID 指定的连接读取字节。

### `liveWaitDrain`

在受到背压的实时响应重新变为可写后完成。

### `liveSend`

一次性提交状态码、响应头和完整响应体。

### `liveWriteInformation`

发送信息性响应，并在其字节写入后完成。

### `liveNext`

通过提供的中间件回调继续处理未匹配的 Node 路由请求。

### `liveNextWithError`

通过提供的 Node `next` 回调转发实时中间件错误。

### `readRequestBodyChunk`

读取下一个请求实体块；空的 `Bytes` 值表示流结束。

### `readRequestBody`

读取剩余请求实体，并在结束后完成。

### `readRequestTrailers`

读取当前请求的尾部字段，保留原始名称和重复项。

### `serve`

绑定 TCP 地址，并将每个请求分派给指定的 VJ 处理函数。

### `rateLimitConsume`

从进程内的固定时间窗口中原子地消耗一次请求额度。


## 重导出的类型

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
