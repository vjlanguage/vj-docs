---
title: "命令行参数"
sidebar:
  order: 12
---


VJ 程序可以使用 `std.args` 声明命令行参数。下面的程序要求提供一个名字并输出问候语；它处理帮助请求，并在解析失败时返回非零状态。

```vj
import args from "std.args"
import io from "std.io"

func main() -> int {
    let parser = args.parserCreate("greet <name>")
    let _ = args.addPositional(parser, "name", true, "Name to greet")
    let result = args.parseArgs(parser)
    if (result.helpRequested as bool) {
        io.print(result.helpText as string)
        return 0
    }
    if !(result.ok as bool) {
        io.print(result.error as string)
        return 1
    }
    let values = result.values as object
    let name = values.name as string
    io.print(`Hello, ${name}!`)
    return 0
}
```

将程序保存为 `greet.vj`，使用包含 `std.args` 的构建运行：

```sh
vj run greet.vj -- VJ
```

输出为 `Hello, VJ!`。运行 `vj run greet.vj -- --help` 可以查看生成的帮助。`parseArgs` 读取进程参数快照；`parse` 接收显式数组，其中第一个元素是程序名。使用 `addFlag` 声明布尔标志，使用 `addOption` 声明字符串或整数选项。
