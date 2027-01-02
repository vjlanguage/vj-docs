---
title: Use VJ in VS Code
sidebar:
  order: 2
---

Install **VJ Language 0.2.167** from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=vj-lang.vj-language). The Marketplace supplies platform packages for macOS Apple silicon, Linux x64 and Linux ARM64.

Install the VJ toolchain separately, open a project containing `.vj` files, and select the compiler used by that project. Set `vj.compiler.path` to the absolute path of `bin/vj` when automatic discovery selects another installation. Restarting the editor is not required after changing the setting; later diagnostics use the new path.

The extension forwards compiler `check` and `lint` diagnostics, including `VJS-*` style rules, and supports unsaved buffers. Its TypeScript language server also provides completion, navigation, symbols and usage hints. Formatting uses the packaged `vjfmt` formatter.

To inspect a file with the selected compiler, run:

```sh
vj lint --no-env path/to/file.vj
```

For a repository-wide check from a VJ source checkout, use `make lint-vj-all VJ_ARTIFACT_ROOT=<artifact-root>` for lint and `make check-vj-editor-parity VJ_ARTIFACT_ROOT=<artifact-root>` for editor/compiler diagnostic parity. These repository gates include compatibility and expected-error fixtures under their maintained contracts.

The current source grammar has retired the Workflow language extension. Ordinary `async` functions, `Task` and `Promise` remain supported. See [Workflow retirement](https://github.com/vjlanguage/vj-language/blob/main/docs/plan/vj-workflow-retirement.md) for the language change and [editor diagnostics](https://github.com/vjlanguage/vj-language/blob/main/vscode-vj/docs/EDITOR_PARITY.md) for the parity and full-source scan contracts.
