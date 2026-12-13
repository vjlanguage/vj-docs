---
title: "std.crypto"
---

Cryptography. Import this module with `import crypto from "std.crypto"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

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
