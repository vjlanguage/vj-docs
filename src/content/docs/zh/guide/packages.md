---
title: "包与依赖"
sidebar:
  order: 20
---

VJ v1.2.0-rc.3 随发行包提供 `bin/vjpm`。包管理器会先解析项目的完整依赖图，再安装并写入 `vj.lock`。可在独立 registry [packages.vjlang.com](https://packages.vjlang.com/) 查找已发布的包。

## 安装 registry 包

在项目的 `vj.json` 中声明直接依赖。Registry 依赖使用目录 API 返回的精确 SemVer 版本：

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

RC3 的 [backendBoot 0.1.4](https://packages.vjlang.com/package/backendBoot) 支持 macOS ARM64 和 Linux x86-64。[vj-agent 0.2.7](https://packages.vjlang.com/package/vj-agent) 及其配套包还支持 Linux ARM64。请按所用工具链版本和目标平台选择包。

VJPM v1.2.0-rc.3 默认使用 VJ registry 及其可信产物 origin。使用其他 registry 时再设置这两个值；它们都必须是无路径的 HTTPS origin，且产物 origin 必须与包下载重定向的主机一致。

```sh
vjpm install
vjpm install --frozen
```

在 `src/main.vj` 中直接把对象传给 `.json()`。RC3 二进制包需要按名称导入 `JsonValue` 和 `server.closed()` 返回的 `ShutdownResult`。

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

使用自定义 registry 时，安装前设置两个 origin：

```sh
export VJPM_REGISTRY=https://REGISTRY_ORIGIN
export VJPM_ARTIFACT_ORIGIN=https://OBJECT_STORAGE_ORIGIN
```

在项目目录执行命令，并确保 `vjpm` 在 `PATH` 中；也可使用发行包内的二进制文件。首次安装会解析直接与传递依赖并生成 `vj.lock`；请同时提交清单和锁文件。`--frozen` 要求锁文件存在，检查锁文件与清单及依赖图一致，然后重新获取锁定产物且不改写锁文件。

一个依赖图中同名包只能选择一个版本。循环、缺少版本或目标产物、版本冲突，以及依赖包要求其他 VJ 版本，都会导致安装失败。

## 本地路径与工作区

独立项目可以通过相对于清单文件的路径声明本地包：

```json
"dependencies": { "domain": { "path": "../packages/domain" } }
```

路径可以指向项目根目录之外的同级目录。根项目的锁文件会记录路径和该包的传递依赖边。

工作区根目录显式列出成员。每个成员单独声明名称、版本和依赖；路径相对于声明它的成员解析：

```json
{
  "manifestVersion": 1,
  "workspace": { "members": ["apps/api", "packages/domain", "packages/store"] }
}
```

例如 `apps/api/vj.json` 可以声明 `"domain": { "path": "../../packages/domain" }`，而 `packages/domain/vj.json` 可以通过 `"path": "../store"` 依赖 store。工作区依赖图可以同时包含本地成员和精确版本的 registry 包。单个根目录 `vj.lock` 会记录本地与远端依赖边；工作区成员保留原位，registry 包安装到 `vj_packages/`。

## 发布包

注册 registry 账号后，使用注册时发放的 publisher key 登录 [packages.vjlang.com](https://packages.vjlang.com/)。请妥善保管该 key。账号可以直接发布包；MVP 会检查包格式和目标产物，不设人工审核队列。包名由首次发布者持有。

VJ 官方包通过运营者发布 API 发布。第三方包由对应账号发布，上传完成后进入公开目录。
