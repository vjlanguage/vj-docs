---
title: "Packages and dependencies"
sidebar:
  order: 20
---

VJ v1.2.0-rc.3 ships `bin/vjpm`. The package manager resolves a project's complete dependency graph before installing it and records the result in `vj.lock`. Use the independent registry at [packages.vjlang.com](https://packages.vjlang.com/) to discover published packages.

## Install a registry package

Declare direct dependencies in the project's `vj.json`. Registry dependencies use an exact SemVer version returned by the catalog API:

```json
{
  "manifestVersion": 1,
  "name": "exampleApp",
  "version": "1.0.0",
  "entry": "src/main.vj",
  "exports": { ".": "src/main.vj" },
  "dependencies": { "backendBoot": "0.1.4" }
}
```

For RC3, [backendBoot 0.1.4](https://packages.vjlang.com/package/backendBoot) supports macOS ARM64 and Linux x86-64. [vj-agent 0.2.7](https://packages.vjlang.com/package/vj-agent) and its companion packages also support Linux ARM64. Select a package built for your toolchain version and target.

VJPM v1.2.0-rc.3 uses the VJ registry and its trusted artifact origin by default. Set these values when you use a different registry; each must be an HTTPS origin with no path, and the artifact origin must match the host used for package redirects.

```sh
vjpm install
vjpm install --frozen
```

Pass the object directly to `.json()` in `src/main.vj`. With the RC3 binary package, import `JsonValue` and the `ShutdownResult` returned by `server.closed()` by name.

```vj
import { ShutdownResult } from "std.http"
import { JsonValue } from "std.jsonValue"
import boot from "backendBoot"
import { Context, Next, Outcome } from "backendBoot"
import { response } from "backendBoot/response"

async func hello(context: Context, _next: Next) -> Outcome {
    return response(context).status(201).json({id: 123, name: "Alice", items: [1, 2]})
}

async func main() -> void {
    let app = boot.createApp().get("/users", hello)
    let server = await app.listen(3000, "127.0.0.1")
    let _ = await server.closed()
}
```

For a custom registry, configure both origins before installing:

```sh
export VJPM_REGISTRY=https://REGISTRY_ORIGIN
export VJPM_ARTIFACT_ORIGIN=https://OBJECT_STORAGE_ORIGIN
```

Run commands from the project directory with `vjpm` on `PATH`, or use the binary in the extracted release bundle. The first install resolves direct and transitive dependencies and writes `vj.lock`; commit both files. `--frozen` requires the lock, checks it against the manifest and dependency graph, and fetches the locked artifacts again without rewriting the lock.

One package name has one selected version in a dependency graph. Cycles, missing versions or target artifacts, conflicting versions, and packages requiring another VJ release make installation fail.

## Local paths and workspaces

A standalone project can declare a local package with a path relative to the project manifest:

```json
"dependencies": { "domain": { "path": "../packages/domain" } }
```

The path may point to a sibling directory outside the project root. The root project's lock file records the path and the package's transitive edges.

A workspace root explicitly lists its members. Each member declares its own name, version and dependencies. Paths are relative to the member that declares them:

```json
{
  "manifestVersion": 1,
  "workspace": { "members": ["apps/api", "packages/domain", "packages/store"] }
}
```

For example, `apps/api/vj.json` can declare `"domain": { "path": "../../packages/domain" }`, and `packages/domain/vj.json` can point to `store` with `"path": "../store"`. Workspace dependencies may combine local members and exact-version registry packages. One root `vj.lock` records local and remote graph edges; workspace members remain in place and registry packages install under `vj_packages/`.

## Publish a package

Create a registry account, then use the publisher key issued at registration to sign in at [packages.vjlang.com](https://packages.vjlang.com/). Keep the key private. The account can publish packages directly; the MVP performs package-format and target checks and does not use a manual review queue. Package names are owned by their first publisher.

Official VJ packages use the operator publication API. Third-party packages are published by their account and appear in the public catalog after the upload completes.
