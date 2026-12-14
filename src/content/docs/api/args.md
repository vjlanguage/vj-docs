---
title: "std.args"
---

Use `import args from "std.args"` to read program arguments and build a command-line parser.

## Exported declarations

```vj
func args() -> [string]
func parserCreate(summary: string) -> object
func addFlag(parser: object, name: string, longName: string, shortName: string, help: string) -> bool
func addOption(parser: object, name: string, longName: string, shortName: string, kind: string, required: bool, help: string) -> bool
func addPositional(parser: object, name: string, required: bool, help: string) -> bool
func addCommand(parser: object, name: string, child: object) -> bool
func helpText(parser: object) -> string
func parse(parser: object, argv: [string]) -> object
func parseArgs(parser: object) -> object
```

## Usage notes

`args()` returns the process argument snapshot. `parserCreate` creates a parser; `addFlag`, `addOption`, `addPositional`, and `addCommand` register its inputs. Option kinds are `string` and `int`.

`parse` treats the first array element as the program name; `parseArgs` reads the current process arguments. The result contains `ok`, `helpRequested`, `helpText`, `error`, `commandPath`, `values`, and `rest`. Check `helpRequested` and `ok` before accessing parsed values. See the [command-line tutorial](../../guide/command-line-arguments/).
