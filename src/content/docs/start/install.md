---
title: "Install VJ"
sidebar:
  order: 1
---

Download the v1.2.0-rc.3 archive for your operating system and architecture from [GitHub Releases](https://github.com/vjlanguage/vj-language/releases/tag/v1.2.0-rc.3). The release provides Linux glibc and musl builds for x86-64 and ARM64, and an Apple silicon build for macOS 13.3 or later. Linux glibc archives target 2.35 or later; use the matching musl archive on older Linux distributions.

Download `SHA256SUMS` from the same release and compare your archive digest with its entry:

```sh
# macOS
shasum -a 256 vj-v1.2.0-rc.3-macos-aarch64.tar.gz
# Linux
sha256sum vj-v1.2.0-rc.3-linux-x86_64.tar.gz
```

Extract the matching archive and run `bin/vj` from its directory. Keep the bundle's runner, libraries and standard library together. For example:

```sh
tar -xzf vj-v1.2.0-rc.3-macos-aarch64.tar.gz
cd vj-v1.2.0-rc.3-macos-aarch64
./bin/vj --version
./bin/vjpm --version
```

Use your platform's actual published archive and directory name. macOS release binaries are ad-hoc signed and are not notarized.
