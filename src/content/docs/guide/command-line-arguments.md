---
title: "Command-line arguments (development)"
sidebar:
  order: 12
---

> This tutorial describes a development build. The published v1.0.0-rc.2 release does not include `std.args`; use a future release that includes this module.

A VJ program can declare command-line arguments with `std.args`. The following program requires a name and prints a greeting. It handles help requests and returns a nonzero status when parsing fails.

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

Save the program as `greet.vj` and run it with a build that includes `std.args`:

```sh
vj run greet.vj -- VJ
```

The output is `Hello, VJ!`. Run `vj run greet.vj -- --help` to display the generated help. `parseArgs` reads the process argument snapshot; `parse` accepts an explicit array whose first element is the program name. Use `addFlag` for boolean flags and `addOption` for string or integer options.
