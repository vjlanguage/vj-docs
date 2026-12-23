---
title: "安装 VJ"
sidebar:
  order: 1
---

从 [GitHub Releases](https://github.com/vjlanguage/vj-language/releases) 下载已发布、且适合操作系统与架构的压缩包。v1.0.0-rc.4 候选包已在 Linux x86-64 和 ARM64 的 glibc、musl 环境，以及 macOS Apple 芯片上验证。glibc 包要求 2.35 或更高版本，macOS 要求 13.3 或更高版本。

从同一发行页下载 `SHA256SUMS`，计算摘要并与对应条目比较：

```sh
# macOS
shasum -a 256 vj-v1.0.0-rc.4-macos-aarch64.tar.gz
# Linux
sha256sum vj-v1.0.0-rc.4-linux-x86_64.tar.gz
```

解压后从目录中运行 `bin/vj`。请保留发行包内的运行器、库和标准库。以 macOS Apple 芯片为例：

```sh
tar -xzf vj-v1.0.0-rc.4-macos-aarch64.tar.gz
cd vj-v1.0.0-rc.4-macos-aarch64
./bin/vj --version
./bin/vjpm --version
```

其他平台请替换为实际已发布压缩包的文件名。rc.4 macOS 候选包使用 ad-hoc 签名，尚未公证。
