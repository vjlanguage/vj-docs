---
title: "std.https"
---

HTTPS transfer. Import this module with `import https from "std.https"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func transfer(method: string, url: string, headers: [Header], requestBodyPath: string, responseBodyPath: string, responseMetadataPath: string, maxBodyBytes: int, deadlineUnixSeconds: int) -> Task<bool>
```

## Usage notes

### `transfer`

Transfer one HTTPS request with certificate verification and no redirects. Use absolute, precreated regular file paths. Empty body paths omit the upload or discard the response body. Output files are restricted to mode 0600. The response body limit applies in either case. The maximum upload and response sizes are 64 MiB. A positive deadline must leave time for the entire transfer. Use zero when the caller imposes no deadline. The native timeout still applies. On true, metadata contains a string status and lowercase response headers. Repeated header values are joined with a comma. HTTP errors are valid responses. On false, discard the response files.
