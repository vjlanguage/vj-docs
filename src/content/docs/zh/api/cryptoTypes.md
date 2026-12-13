---
title: "std.cryptoTypes"
---

导入方式：`import cryptoTypes from "std.cryptoTypes"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
struct SigningKey {
    token: int
}

struct VerificationKey {
    token: int
}
```

## 接口说明（英文）

### `SigningKey`

Process-local capability for signing Ed25519 messages.

### `VerificationKey`

Process-local capability for verifying Ed25519 signatures.
