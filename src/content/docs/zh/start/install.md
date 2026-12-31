---
title: "安装 VJ"
sidebar:
  order: 1
---

从 [GitHub Releases](https://github.com/vjlanguage/vj-language/releases/tag/v1.2.0-rc.3) 下载适合操作系统和架构的 v1.2.0-rc.3 压缩包。发行包提供 Linux x86-64 和 ARM64 的 glibc、musl 版本，以及 macOS 13.3 及以上的 Apple 芯片版本。Linux glibc 包面向 2.35 或更新版本；较旧的 Linux 发行版请使用对应的 musl 包。

从同一发行页下载 `SHA256SUMS`，计算摘要并与对应条目比较：

```sh
# macOS
shasum -a 256 vj-v1.2.0-rc.3-macos-aarch64.tar.gz
# Linux
sha256sum vj-v1.2.0-rc.3-linux-x86_64.tar.gz
```

解压后从目录中运行 `bin/vj`。请保留发行包内的运行器、库和标准库。以 macOS Apple 芯片为例：

```sh
tar -xzf vj-v1.2.0-rc.3-macos-aarch64.tar.gz
cd vj-v1.2.0-rc.3-macos-aarch64
./bin/vj --version
./bin/vjpm --version
```

其他平台请替换为实际发布的压缩包名称。macOS 发行版二进制采用 ad-hoc 签名，尚未公证。
