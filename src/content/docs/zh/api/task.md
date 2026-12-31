---
title: "std.task"
---

导入方式：`import task from "std.task"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func close<T>(value: Task<T>) -> bool

func isReady<T>(value: Task<T>) -> bool
```

## 接口说明

### `close`

释放已结束任务的句柄；仍在运行的任务由其所属作用域管理。

### `isReady`

判断任务是否已完成，不等待任务结束。
