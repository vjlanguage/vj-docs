---
title: "Packages and dependencies"
sidebar:
  order: 20
---

The v1.0.0-rc.4 candidate includes `bin/vjpm`. A standalone project can install exact SemVer versions of compiled VJ packages from an explicitly configured HTTPS registry. The registry has no default origin, and a package is installable only after its operator publishes an artifact for the matching VJ release and platform target.

## Install a registry package

Declare direct dependencies in the project's `vj.json`. Use a version returned by the registry API; `sampleLib` below is a placeholder.

```json
{
  "manifestVersion": 1,
  "name": "exampleApp",
  "version": "1.0.0",
  "entry": "src/main.vj",
  "exports": { ".": "src/main.vj" },
  "dependencies": { "sampleLib": "1.2.3" }
}
```

Configure the registry origin and the trusted HTTPS origin for its private object-storage redirects. The operator provides both values. `VJPM_ARTIFACT_ORIGIN` is an origin without a path.

```sh
export VJPM_REGISTRY=https://REGISTRY_ORIGIN
export VJPM_ARTIFACT_ORIGIN=https://OBJECT_STORAGE_ORIGIN
vjpm install
vjpm install --frozen
```

Run the commands from the project directory with `vjpm` on `PATH`, or replace `vjpm` with the path to the extracted release binary. The first install selects the reachable dependency graph and writes `vj.lock`. Commit `vj.json` and `vj.lock`. `--frozen` requires that lock, validates its dependency edges against the manifest and fetches the locked registry artifacts again without rewriting it. One package name has one selected version in the graph; version conflicts, cycles, missing target artifacts and incompatible VJ releases fail installation.

The independent VJ registry is planned at `https://packages.vjlang.com`. After deployment, its catalog and `/agent-install.txt` provide version and target discovery for coding agents. Until the catalog contains a published package, an empty result is expected.

## Local workspace graph

A workspace root declares its members explicitly. Each member declares its own name, version and direct dependencies. Paths are relative to the member that declares them:

```json
{
  "manifestVersion": 1,
  "workspace": { "members": ["apps/api", "packages/domain", "packages/store"] }
}
```

For example, `apps/api/vj.json` can contain `"dependencies": { "domain": { "path": "../../packages/domain" } }`; `packages/domain/vj.json` can point to `store` with `{ "path": "../store" }`. The root owns one `vj.lock`. Run `vjpm install` at the root to validate and lock the graph; `vjpm install --frozen` checks that the manifests still match it. Workspace members stay in place instead of being copied into `vj_packages`.

The rc.4 candidate does not combine registry dependencies with local workspace members. Standalone path dependencies and workspace `add`, `update` and `remove` commands are also outside the current CLI contract. A package directory does not become a dependency unless the manifest declares its edge.
