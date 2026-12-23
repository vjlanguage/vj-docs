---
title: "std.markdown"
---

Markdown rendering. Import this module with `import markdown from "std.markdown"`.

The declarations below describe the v1.0.0-rc.4 standard library. Names were checked for import with the macOS ARM64 rc.4 candidate; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func renderHtml(source: string) -> string
```

## Usage notes

### `renderHtml`

Render the VJ Markdown profile to HTML with raw HTML and unsafe schemes removed.
