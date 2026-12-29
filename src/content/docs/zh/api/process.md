---
title: "std.process"
---

导入方式：`import process from "std.process"`。

以下声明对应 v1.2.0-rc.3 候选版标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选版检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
type UncaughtExceptionHandler = func(any, string) -> void

func onUncaughtException(handler: UncaughtExceptionHandler) -> bool

func spawn(executable: string, arguments: [string], workingDirectory: string) -> ChildProcess

func spawnWithEnvironment(executable: string, arguments: [string], workingDirectory: string, environment: [string]) -> ChildProcess

func spawnWithEnvironmentChanges(executable: string, arguments: [string], workingDirectory: string, removeEnvironment: [string], environment: [string]) -> ChildProcess

func readStdout(child: ChildProcess, maxBytes: int) -> Task<ReadResult>

func readStderr(child: ChildProcess, maxBytes: int) -> Task<ReadResult>

func writeStdin(child: ChildProcess, data: Bytes) -> Task<void>

func closeStdin(child: ChildProcess) -> Task<void>

func wait(child: ChildProcess) -> Task<int>

func close(child: ChildProcess) -> bool
```

## 重新导出的类型

- `ChildProcess`：由当前执行作用域持有的子进程句柄。
- `ReadResult`：输出流的 `Data(Bytes)` 或 `End`。

## 接口说明

### `onUncaughtException`

为分离的事件循环回调失败添加监听器。监听器按注册顺序运行，接收原始抛出值和 Node 事件来源。

### 子进程生命周期

`spawn` 使用明确的可执行文件和参数启动子进程。`workingDirectory` 为空字符串时继承当前目录。标准输出与标准错误需要分别读取；每次读取返回一个任务，其 `ReadResult` 区分字节数据与流结束。`writeStdin` 写入全部字节，已等待的写入完成后可用 `closeStdin` 结束输入。`wait` 返回退出状态；因信号退出时返回 128 加信号编号。`close` 释放句柄并取消未完成的操作。

`spawnWithEnvironment` 在继承当前环境后为子进程覆盖 `NAME=value` 项。`spawnWithEnvironmentChanges` 会先移除指定的继承变量，再设置仅作用于子进程的覆盖值。

下面的 Unix 示例与子进程交换一段字节并等待退出：

```vj
import process from "std.process"
import * as bytes from "std.bytes"
import { ReadResult } from "std.process"

func isReply(result: ReadResult) -> bool {
    match result {
        ReadResult::Data(data) => { return bytes.len(data) == 4 && bytes.contains(data, bytes.fromString("pong")) }
        ReadResult::End => { return false }
    }
    return false
}

async func main() -> int {
    let child = process.spawn("/bin/sh", ["-c", "cat; exit 0"], "")
    await process.writeStdin(child, bytes.fromString("pong"))
    await process.closeStdin(child)
    if !isReply(await process.readStdout(child, 64)) { return 1 }
    let status = await process.wait(child)
    if !process.close(child) { return 2 }
    return status
}
```
