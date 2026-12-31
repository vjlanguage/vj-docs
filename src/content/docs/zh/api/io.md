---
title: "std.io"
---

导入方式：`import io from "std.io"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func writeError(text: string) -> void

func write(text: string) -> void

func print(text: string) -> void
```

## 接口说明

### `writeError`

向标准错误输出诊断信息，不追加换行符。

### `write`

向进程的标准输出写入文本，不追加换行符。

### `print`

向进程的标准输出写入文本，并追加换行符。
