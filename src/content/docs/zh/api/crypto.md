---
title: "std.crypto"
---

导入方式：`import crypto from "std.crypto"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func loadSigningKey(seedHex: string, publicKeyHex: string) -> SigningKey

func loadVerificationKey(publicKeyHex: string) -> VerificationKey

func signEd25519(key: SigningKey, message: string) -> string

func verifyEd25519(key: VerificationKey, message: string, signature: string) -> bool

func hmacSha256(key: Bytes, message: Bytes) -> Bytes

func sha1Base64(message: string) -> string

func sha1Base64Bytes(message: Bytes) -> string

func sha256Hex(message: string) -> string

func randomToken(byteCount: int) -> string

func uuid() -> string

func base64UrlEncode(value: string) -> string

func base64UrlDecode(value: string) -> string?

func bcryptVerify(password: string, hash: string) -> Task<bool>

func ed25519KeypairHex() -> string
```
