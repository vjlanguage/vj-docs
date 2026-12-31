---
title: "Your first program"
sidebar:
  order: 2
---

Create `hello.vj` inside the extracted release directory:

```vj
import io from "std.io"

func main() -> int {
    io.print("Hello, VJ!")
    return 0
}
```

Run it directly:

```sh
./bin/vj run hello.vj
```

The output is `Hello, VJ!`. The `std.io` import supplies `io.print`, and `main` is the program entry point.

Build a standalone AOT executable:

```sh
./bin/vj build hello.vj --emit executable --aot -o hello
./hello
```

The v1.2.0-rc.3 release candidate supports this path without the LLVM backend.
