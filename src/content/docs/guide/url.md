---
title: "URLs and query parameters"
sidebar:
  order: 9
---

The query parser preserves the order of parameters. `first` returns the first value for a name. This example prints `VJ`.

```vj
import io from "std.io"
import url from "std.url"

func main() -> int {
    let params = url.parseQuery("name=VJ&lang=en")
    io.print(url.first(params, "name"))
    return 0
}
```
