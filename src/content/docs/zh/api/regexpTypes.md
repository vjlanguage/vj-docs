---
title: "std.regexpTypes"
---

导入方式：`import regexpTypes from "std.regexpTypes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `RegExp`

具有独立执行游标的进程内正则表达式。

### `RegExpCapture`

按声明顺序排列的捕获组；未命名组的名称为空。

### `RegExpMatch`

完整匹配文本、以 UTF-16 为单位的半开区间以及捕获组。
