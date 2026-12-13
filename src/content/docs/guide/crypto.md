---
title: "Cryptographic digests"
sidebar:
  order: 12
---

`std.crypto.sha256Hex` returns a lowercase SHA-256 digest of UTF-8 text. This example prints the digest of `hello`.

```vj
import io from "std.io"
import crypto from "std.crypto"

func main() -> int {
    io.print(crypto.sha256Hex("hello"))
    return 0
}
```
