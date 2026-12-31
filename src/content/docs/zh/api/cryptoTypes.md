---
title: "std.cryptoTypes"
---

导入方式：`import cryptoTypes from "std.cryptoTypes"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct SigningKey {
    token: int
}

struct VerificationKey {
    token: int
}
```

## 接口说明

### `SigningKey`

用于签署 Ed25519 消息的进程内能力句柄。

### `VerificationKey`

用于验证 Ed25519 签名的进程内能力句柄。
