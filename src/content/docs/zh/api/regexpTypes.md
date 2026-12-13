---
title: "std.regexpTypes"
---

导入方式：`import regexpTypes from "std.regexpTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct RegExp {
    token: int,
}

struct RegExpCapture {
    name: string,
    value: string?,
    start: int?,
    end: int?,
    codeUnits: [int]?,
}

struct RegExpMatch {
    text: string,
    start: int,
    end: int,
    captures: [RegExpCapture],
    codeUnits: [int]?,
}

enum RegExpCompilation {
    Compiled(RegExp),
    Invalid(string),
}
```

## 接口说明（英文）

### `RegExp`

Process-local RegExp with an independent execution cursor.

### `RegExpCapture`

Capture group in declaration order. Unnamed groups have an empty name.

### `RegExpMatch`

Full matched text, its half-open UTF-16 span, and the capture groups.
