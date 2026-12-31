---
title: "std.datetime"
---

Date and time. Import this module with `import datetime from "std.datetime"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func formatUtc(unixSeconds: int, format: string) -> string

func parseUtc(value: string, format: string) -> int?
```

## Usage notes

### `formatUtc`

Format Unix seconds as UTC using the runtime's strftime-compatible format.

### `parseUtc`

Parse a UTC date-time, returning null when input or format is invalid.
