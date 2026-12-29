---
title: "std.process"
---

Child processes and process hooks. Import this module with `import process from "std.process"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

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

## Re-exported types

- `ChildProcess` — a child handle owned by the execution scope.
- `ReadResult` — `Data(Bytes)` or `End` for one output stream.

## Usage notes

### `onUncaughtException`

Add a listener for failures from detached event-loop callbacks. Listeners run in registration order and receive the original thrown value and the Node event origin.

### Child lifecycle

`spawn` starts an executable with explicit arguments. An empty `workingDirectory` inherits the current directory. Read stdout and stderr independently; each read returns a task whose `ReadResult` distinguishes data from end of stream. `writeStdin` writes all bytes, and `closeStdin` signals the end of input after awaited writes. `wait` returns the exit status; a signal termination returns 128 plus its signal number. `close` releases the handle and cancels outstanding operations.

`spawnWithEnvironment` applies child-only `NAME=value` overrides after inheriting the current environment. `spawnWithEnvironmentChanges` first removes the named inherited variables, then applies the child-only overrides.

This Unix example exchanges one byte sequence with a child and waits for its exit:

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
