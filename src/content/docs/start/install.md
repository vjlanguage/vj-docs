---
title: "Install VJ"
sidebar:
  order: 1
---

Download a published archive for your operating system and architecture from [GitHub Releases](https://github.com/vjlanguage/vj-language/releases). The v1.0.0-rc.4 candidate has been validated on Linux x86-64 and ARM64 with glibc or musl, and macOS Apple silicon. The glibc builds target 2.35 or later, and macOS requires 13.3 or later.

Download `SHA256SUMS` from the same release and compare your archive digest with its entry. For example:

```sh
# macOS
shasum -a 256 vj-v1.0.0-rc.4-macos-aarch64.tar.gz
# Linux
sha256sum vj-v1.0.0-rc.4-linux-x86_64.tar.gz
```

Extract the matching archive and run `bin/vj` from its directory. Keep the bundle's runner, libraries and standard library together. For example:

```sh
tar -xzf vj-v1.0.0-rc.4-macos-aarch64.tar.gz
cd vj-v1.0.0-rc.4-macos-aarch64
./bin/vj --version
./bin/vjpm --version
```

Use your platform's actual published archive and directory name. The rc.4 macOS candidate binaries are ad-hoc signed and are not notarized.
