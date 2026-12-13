---
title: "Date and time"
sidebar:
  order: 10
---

Use `std.datetime.formatUtc` to format Unix seconds in UTC. This example prints `1970-01-01`.

```vj
import io from "std.io"
import datetime from "std.datetime"

func main() -> int {
    io.print(datetime.formatUtc(0, "%Y-%m-%d"))
    return 0
}
```
