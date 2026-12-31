---
title: "第一个程序"
sidebar:
  order: 2
---

在解压后的发行目录中创建 `hello.vj`：

```vj
import io from "std.io"

func main() -> int {
    io.print("Hello, VJ!")
    return 0
}
```

直接运行：

```sh
./bin/vj run hello.vj
```

输出为 `Hello, VJ!`。`std.io` 提供 `io.print`，`main` 是程序入口。

构建独立 AOT 可执行文件：

```sh
./bin/vj build hello.vj --emit executable --aot -o hello
./hello
```

v1.2.0-rc.3 候选发行包无需 LLVM 后端即可使用这条构建路径。
