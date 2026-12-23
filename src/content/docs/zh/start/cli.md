---
title: "命令行使用"
sidebar:
  order: 3
---

从解压后的发行包运行 `vj`。以下命令假设当前目录是发行包目录，且已创建 `hello.vj`。

| 命令 | 用途 |
| --- | --- |
| `./bin/vj --version` | 查看版本。 |
| `./bin/vj --help` | 查看支持的命令。 |
| `./bin/vj check hello.vj` | 检查源码。 |
| `./bin/vj run hello.vj` | 运行源码。 |
| `./bin/vj build hello.vj -o hello.vjp` | 构建 checked 程序。 |
| `./bin/vj run hello.vjp` | 运行 checked 程序。 |
| `./bin/vj build hello.vj --emit executable -o hello` | 构建独立可执行文件。 |
| `./bin/vj build hello.vj --emit executable --aot -o hello` | 构建独立 AOT 可执行文件。 |
| `./bin/vj build-info` | 查看构建配置。 |
| `./bin/vjpm --help` | 查看包管理命令和依赖来源配置。 |

精确版本的 HTTPS 安装与本地工作区说明见[包与依赖](../../guide/packages/)。
