---
title: "std.io"
---

导入方式：`import io from "std.io"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func writeError(text: string) -> void

func write(text: string) -> void

func print(text: string) -> void
```

## 接口说明（英文）

### `writeError`

Write a diagnostic to standard error without adding a newline.

### `write`

Write text to the process standard output without adding a newline.

### `print`

Write text to the process standard output followed by a newline.
