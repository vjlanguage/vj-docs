---
title: "std.db"
---

Database operations. Import this module with `import db from "std.db"`.

The declarations below describe the v1.0.0-rc.2 standard library. Names were checked for import with the macOS ARM64 release; individual operations and other platforms may have different validation coverage.

## Exported declarations

```vj
func open(url: string) -> Task<Database>

func query(database: Database, sql: string, parameters: [SqlValue]) -> Task<[[SqlValue]]>

func querySync(database: Database, sql: string, parameters: [SqlValue]) -> [[SqlValue]]

func observeRevision(database: Database) -> int?

func queryOrNull(database: Database, sql: string, parameters: [SqlValue]) -> Task<[[SqlValue]]?>

func execute(database: Database, sql: string, parameters: [SqlValue]) -> Task<int>

func executeOrNull(database: Database, sql: string, parameters: [SqlValue]) -> Task<int?>

func close(database: Database) -> Task<void>

func executeBatchOrNull(database: Database, statements: [string], parameters: [[SqlValue]]) -> Task<int?>

func begin(database: Database) -> Task<Transaction>

func queryTransaction(transaction: Transaction, sql: string, parameters: [SqlValue]) -> Task<[[SqlValue]]>

func queryTransactionOrNull(transaction: Transaction, sql: string, parameters: [SqlValue]) -> Task<[[SqlValue]]?>

func executeTransaction(transaction: Transaction, sql: string, parameters: [SqlValue]) -> Task<int>

func executeTransactionOrNull(transaction: Transaction, sql: string, parameters: [SqlValue]) -> Task<int?>

func commit(transaction: Transaction) -> Task<void>

func rollback(transaction: Transaction) -> Task<void>
```
