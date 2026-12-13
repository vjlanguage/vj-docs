---
title: "Modules and imports"
sidebar:
  order: 8
---

A VJ file can import a standard library module by its `std.*` name. The imported alias is used to access exported members.

```vj
import io from "std.io"
import string from "std.string"

func main() -> int {
    let text = string.trim("  VJ Language  ")
    io.print(string.toUpper(text))
    return 0
}
```

In this example `string` is the local alias and `std.string` is the module path. See [the API index](../../api/) for available reference pages.

To split a program across files, export a declaration from one file and import it by a relative path. Put these files in the same directory:

`greetings.vj`

```vj
export func greeting(name: string) -> string {
    return `Hello, ${name}!`
}
```

`main.vj`

```vj
import io from "std.io"
import { greeting } from "./greetings"

func main() -> int {
    io.print(greeting("VJ"))
    return 0
}
```

Run `vj run main.vj` from that directory. The program prints `Hello, VJ!`.

## Re-export a name

A module can forward a name exported by another module. Put these three files in the same directory:

`greetings.vj`

```vj
export func greeting(name: string) -> string {
    return `Hello, ${name}!`
}
```

`index.vj`

```vj
export { greeting } from "./greetings"
```

`main.vj`

```vj
import io from "std.io"
import { greeting } from "./index"

func main() -> int {
    io.print(greeting("VJ"))
    return 0
}
```

Run `vj run main.vj` in that directory. The program prints `Hello, VJ!`.
