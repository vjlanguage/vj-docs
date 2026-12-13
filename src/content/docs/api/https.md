---
title: "std.https"
---

HTTPS transfer. Import this module with `import https from "std.https"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func transfer(method: string, url: string, headers: [Header], requestBodyPath: string, responseBodyPath: string, responseMetadataPath: string, maxBodyBytes: int, deadlineUnixSeconds: int) -> Task<bool>
```
