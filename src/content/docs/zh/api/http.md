---
title: "std.http"
---

导入方式：`import http from "std.http"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct Server {
    handle: ServerHandle,
}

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
