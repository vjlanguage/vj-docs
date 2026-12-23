---
title: "包与依赖"
sidebar:
  order: 20
---

v1.0.0-rc.4 候选包包含 `bin/vjpm`。独立项目可以从显式配置的 HTTPS registry 安装精确 SemVer 版本的 VJ 编译包。CLI 没有默认 registry 地址；只有运营者发布了与当前 VJ 版本和平台目标匹配的产物，包才能安装。

## 安装 registry 包

在项目的 `vj.json` 中声明直接依赖。版本应来自 registry API；下面的 `sampleLib` 仅为占位名称。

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

配置 registry 地址，以及私有对象存储重定向所使用的可信 HTTPS origin。两项配置均由运营者提供；`VJPM_ARTIFACT_ORIGIN` 不包含路径。

```sh
export VJPM_REGISTRY=https://REGISTRY_ORIGIN
export VJPM_ARTIFACT_ORIGIN=https://OBJECT_STORAGE_ORIGIN
vjpm install
vjpm install --frozen
```

在项目目录执行命令，并确保 `vjpm` 在 `PATH` 中；也可把 `vjpm` 替换为解压后发行包的实际二进制路径。首次安装解析可达依赖图并写入 `vj.lock`。将 `vj.json` 和 `vj.lock` 一起提交。`--frozen` 要求锁文件存在，检查依赖边与清单一致，并重新获取锁定的 registry 产物，不改写锁文件。整个依赖图中同名包只选一个版本；版本冲突、循环、目标产物缺失或 VJ 版本不兼容都会使安装失败。

独立 VJ registry 计划使用 `https://packages.vjlang.com`。部署后，站点目录与 `/agent-install.txt` 可供编程智能体发现版本和平台目标。在包正式发布前，目录为空是正常状态。

## 本地工作区依赖图

工作区根目录显式列出成员。每个成员分别声明名称、版本和直接依赖；依赖路径相对于声明它的成员解析：

```json
{
  "manifestVersion": 1,
  "workspace": { "members": ["apps/api", "packages/domain", "packages/store"] }
}
```

例如，`apps/api/vj.json` 可以声明 `"dependencies": { "domain": { "path": "../../packages/domain" } }`；`packages/domain/vj.json` 可以使用 `{ "path": "../store" }` 依赖 `store`。根目录拥有唯一的 `vj.lock`。在根目录执行 `vjpm install` 以验证并锁定依赖图；`vjpm install --frozen` 检查清单是否仍与锁文件一致。工作区成员保留在原目录，不复制到 `vj_packages`。

rc.4 候选版尚不支持在同一工作区混用 registry 依赖与本地成员。独立项目的路径依赖，以及工作区的 `add`、`update` 和 `remove` 命令，也不属于当前 CLI 契约。目录里的包必须通过清单中的依赖边显式声明。
