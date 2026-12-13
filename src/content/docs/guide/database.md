---
title: "SQLite database"
sidebar:
  order: 8
---

Use `std.db` to open a SQLite database and run asynchronous statements. This example creates an in-memory database, inserts a value with a bound parameter, reads it back and closes the database. It prints `VJ`. Use parameter placeholders for values instead of building SQL from user input.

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
