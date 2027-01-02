---
title: 在 VS Code 中使用 VJ
sidebar:
  order: 2
---

从 [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=vj-lang.vj-language) 安装 **VJ Language 0.2.167**。Marketplace 提供 macOS Apple 芯片、Linux x64 和 Linux ARM64 的平台安装包。

另行安装 VJ 工具链，打开包含 `.vj` 文件的项目，并选择该项目使用的编译器。如果自动发现选中了其他安装，请将 `vj.compiler.path` 设置为 `bin/vj` 的绝对路径。修改设置后无需重启编辑器，后续诊断会使用新路径。

扩展会转发编译器的 `check` 和 `lint` 诊断，包括 `VJS-*` 风格规则，也会检查未保存的缓冲区。TypeScript 语言服务器还提供补全、导航、符号和用法提示。格式化使用扩展随包提供的 `vjfmt`。

使用选定的编译器检查单个文件：

```sh
vj lint --no-env path/to/file.vj
```

在 VJ 源码仓库中，可以运行 `make lint-vj-all VJ_ARTIFACT_ROOT=<artifact-root>` 检查全仓库 lint，运行 `make check-vj-editor-parity VJ_ARTIFACT_ROOT=<artifact-root>` 检查编辑器与编译器诊断的一致性。这些仓库级门禁会按照维护中的契约检查兼容性和预期错误测试文件。

当前源码语法已移除 Workflow 语言扩展。普通 `async` 函数、`Task` 和 `Promise` 仍受支持。语言变更见 [Workflow 退役说明](https://github.com/vjlanguage/vj-language/blob/main/docs/plan/vj-workflow-retirement.md)，诊断一致性和全仓扫描规则见[编辑器诊断说明](https://github.com/vjlanguage/vj-language/blob/main/vscode-vj/docs/EDITOR_PARITY.md)。
