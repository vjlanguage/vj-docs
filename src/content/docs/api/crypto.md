---
title: "std.crypto"
---

Cryptography. Import this module with `import crypto from "std.crypto"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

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

## Usage notes

### `loadSigningKey`

Validate and retain one seed/public-key pair in the process host.

### `loadVerificationKey`

Validate and retain one Ed25519 public key in the process host.

### `signEd25519`

Sign a UTF-8 message and return its unpadded base64url signature.

### `verifyEd25519`

Verify a UTF-8 message and unpadded base64url Ed25519 signature.

### `hmacSha256`

Compute a binary HMAC-SHA256 tag with an arbitrary-length key.

### `sha1Base64`

Return the SHA-1 digest of UTF-8 text as unpadded standard base64 for HTTP entity tags.

### `sha1Base64Bytes`

Unpadded Base64 encoding of the SHA-1 digest of binary bytes.

### `sha256Hex`

Return the lowercase hexadecimal SHA-256 digest of UTF-8 text.

### `randomToken`

Return cryptographically secure random bytes encoded as unpadded base64url.

### `uuid`

Return an RFC 4122 version 4 UUID generated from the operating system RNG.

### `base64UrlEncode`

Encode UTF-8 text using unpadded base64url.

### `base64UrlDecode`

Decode unpadded base64url as UTF-8 text, or return null for invalid input.

### `bcryptVerify`

Verify a bcrypt password hash asynchronously on the bounded host worker pool.

### `ed25519KeypairHex`

Generate an Ed25519 keypair as `publicHex|seedAndPublicHex` using the OS RNG.


## Re-exported types

- `SigningKey` — [std.cryptoTypes](../cryptotypes/)
- `VerificationKey` — [std.cryptoTypes](../cryptotypes/)
