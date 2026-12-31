---
title: "std.crypto"
---

导入方式：`import crypto from "std.crypto"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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

## 接口说明

### `loadSigningKey`

在进程宿主中验证并保留一对种子和公钥。

### `loadVerificationKey`

在进程宿主中验证并保留一个 Ed25519 公钥。

### `signEd25519`

签署 UTF-8 消息，返回无填充的 base64url 签名。

### `verifyEd25519`

验证 UTF-8 消息及其无填充 base64url Ed25519 签名。

### `hmacSha256`

使用任意长度的密钥计算二进制 HMAC-SHA256 标签。

### `sha1Base64`

返回 UTF-8 文本的 SHA-1 摘要，使用无填充的标准 base64 编码，可用于 HTTP 实体标签。

### `sha1Base64Bytes`

返回二进制字节的 SHA-1 摘要，使用无填充的 Base64 编码。

### `sha256Hex`

返回 UTF-8 文本的 SHA-256 摘要，采用小写十六进制编码。

### `randomToken`

返回密码学安全随机字节，使用无填充 base64url 编码。

### `uuid`

使用操作系统随机数生成器生成 RFC 4122 第 4 版 UUID。

### `base64UrlEncode`

使用无填充 base64url 编码 UTF-8 文本。

### `base64UrlDecode`

将无填充 base64url 解码为 UTF-8 文本；输入无效时返回 `null`。

### `bcryptVerify`

在有界宿主工作线程池中异步验证 bcrypt 密码哈希。

### `ed25519KeypairHex`

使用操作系统随机数生成器生成 Ed25519 密钥对，格式为 `publicHex|seedAndPublicHex`。


## 重导出的类型

- `SigningKey` — [std.cryptoTypes](../cryptotypes/)
- `VerificationKey` — [std.cryptoTypes](../cryptotypes/)
