---
title: "Command-line usage"
sidebar:
  order: 3
---

Run `vj` from the extracted bundle. Replace `./bin/vj` with your installed path if appropriate.

| Command | Purpose |
| --- | --- |
| `./bin/vj --version` | Show the release version. |
| `./bin/vj --help` | List supported commands. |
| `./bin/vj check hello.vj` | Check a source file. |
| `./bin/vj run hello.vj` | Run a source file. |
| `./bin/vj build hello.vj -o hello.vjp` | Build a checked program. |
| `./bin/vj run hello.vjp` | Run the checked program. |
| `./bin/vj build hello.vj --emit executable -o hello` | Build a standalone executable. |
| `./bin/vj build hello.vj --emit executable --aot -o hello` | Build a standalone AOT executable. |
| `./bin/vj build-info` | Inspect build configuration. |
| `./bin/vjpm --help` | Inspect package-manager commands and source configuration. |

The examples assume you are in the extracted bundle directory and have created `hello.vj`.

See [packages and dependencies](../../guide/packages/) for exact-version HTTPS installation and local workspaces.
