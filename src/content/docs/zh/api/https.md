---
title: "std.https"
---

导入方式：`import https from "std.https"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func transfer(method: string, url: string, headers: [Header], requestBodyPath: string, responseBodyPath: string, responseMetadataPath: string, maxBodyBytes: int, deadlineUnixSeconds: int) -> Task<bool>
```

## 接口说明

### `transfer`

执行一次 HTTPS 请求，验证证书且不跟随重定向。文件路径必须是预先创建的普通文件绝对路径；请求体路径为空时不上传，响应体路径为空时丢弃响应体。输出文件权限限制为 `0600`，无论是否保存响应体，响应体大小限制都生效。上传和响应的最大大小均为 64 MiB。正数截止时间必须覆盖整个传输过程；调用方不设截止时间时使用零，底层超时仍然生效。返回 `true` 时，元数据包含字符串状态码和小写响应头，重复头值以逗号连接；HTTP 错误状态也是有效响应。返回 `false` 时应丢弃响应文件。
