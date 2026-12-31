---
title: "std.markdown"
---

Markdown rendering. Import this module with `import markdown from "std.markdown"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func renderHtml(source: string) -> string
```

## Usage notes

### `renderHtml`

Render the VJ Markdown profile to HTML with raw HTML and unsafe schemes removed.
