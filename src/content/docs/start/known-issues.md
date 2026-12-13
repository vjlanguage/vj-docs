---
title: "Known issues"
sidebar:
  order: 4
---

## Integer operators in v1.0.0-rc.2

On macOS ARM64, the v1.0.0-rc.2 release accepts bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`) and exponentiation (`**`) during checking, but execution reports that the operator is not implemented. Use an alternative implementation until a release with the fix is available.
