---
title: "std.cryptoTypes"
---

Cryptography types. Import this module with `import cryptoTypes from "std.cryptoTypes"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
struct SigningKey {
    token: int
}

struct VerificationKey {
    token: int
}
```

## Usage notes

### `SigningKey`

Process-local capability for signing Ed25519 messages.

### `VerificationKey`

Process-local capability for verifying Ed25519 signatures.
