---
title: "SQLite 数据库"
sidebar:
  order: 8
---

使用 `std.db` 打开 SQLite 数据库并异步执行语句。示例创建内存数据库，使用参数绑定写入数据，查询后关闭数据库，输出 `VJ`。输入值应通过参数占位符传递。

```vj
import db from "std.db"
import { SqlValue } from "std.dbTypes"
import io from "std.io"

async func main() -> int {
    let database = await db.open("sqlite::memory:")
    let _ = await db.execute(database, "CREATE TABLE greetings (name TEXT)", [])
    let _ = await db.execute(database, "INSERT INTO greetings (name) VALUES (?)", [SqlValue::String("VJ")])
    let rows = await db.query(database, "SELECT name FROM greetings", [])
    match rows[0][0] {
        SqlValue::String(name) => { io.print(name) },
        _ => { io.print("unexpected value") },
    }
    await db.close(database)
    return 0
}
```
