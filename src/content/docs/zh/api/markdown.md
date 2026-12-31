---
title: "std.markdown"
---

导入方式：`import markdown from "std.markdown"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func renderHtml(source: string) -> string
```

## 接口说明

### `renderHtml`

将 VJ Markdown 语法渲染为 HTML，并移除原始 HTML 和不安全的 URL 协议。
