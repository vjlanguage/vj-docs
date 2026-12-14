---
title: "std.args"
---

使用 `import args from "std.args"` 读取程序参数并创建命令行解析器。

## 导出声明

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

## 使用说明

`args()` 返回进程参数快照。`parserCreate` 创建解析器；`addFlag`、`addOption`、`addPositional` 和 `addCommand` 注册输入。选项类型为 `string` 或 `int`。

`parse` 将数组的第一个元素视为程序名；`parseArgs` 读取当前进程参数。结果包含 `ok`、`helpRequested`、`helpText`、`error`、`commandPath`、`values` 和 `rest`。访问解析值之前请检查 `helpRequested` 和 `ok`。参见[命令行教程](../../guide/command-line-arguments/)。
