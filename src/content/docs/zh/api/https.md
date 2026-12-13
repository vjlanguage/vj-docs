---
title: "std.https"
---

导入方式：`import https from "std.https"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

```vj
func transfer(method: string, url: string, headers: [Header], requestBodyPath: string, responseBodyPath: string, responseMetadataPath: string, maxBodyBytes: int, deadlineUnixSeconds: int) -> Task<bool>
```

## 接口说明（英文）

### `transfer`

Transfer one HTTPS request with certificate verification and no redirects. Use absolute, precreated regular file paths. Empty body paths omit the upload or discard the response body. Output files are restricted to mode 0600. The response body limit applies in either case. The maximum upload and response sizes are 64 MiB. A positive deadline must leave time for the entire transfer. Use zero when the caller imposes no deadline. The native timeout still applies. On true, metadata contains a string status and lowercase response headers. Repeated header values are joined with a comma. HTTP errors are valid responses. On false, discard the response files.
