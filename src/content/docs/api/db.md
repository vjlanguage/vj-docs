---
title: "std.db"
---

Database operations. Import this module with `import db from "std.db"`.

The declarations below describe the v1.2.0-rc.3 standard library. Names were checked for import with the macOS ARM64 v1.2.0-rc.3 release candidate; individual operations and other platforms may have different validation coverage.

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

## Usage notes

### `open`

Open a SQLite database and create its bounded pool.

### `query`

Execute a parameterized query and return detached rows as dynamic values.

### `querySync`

Execute a bounded read synchronously on the current execution owner. This contract never creates a Task; writes and transactions remain async.

### `observeRevision`

Observe external commits on this database's fixed connection. A null means a synchronous observation is unavailable.

### `queryOrNull`

Execute a read where the caller explicitly handles database failure as null. Use query when the failure must reject the task and remain visible.

### `execute`

Execute a parameterized statement and return its affected-row count.

### `executeOrNull`

Execute a write whose caller explicitly maps a database failure.

### `close`

Close the pool and invalidate its capability after outstanding users finish.

### `executeBatchOrNull`

Execute a batch of bound write statements in one transaction. SQL failure rolls back the batch and returns null.

### `begin`

Begin an isolated transaction that owns one pool connection until completion.

### `queryTransaction`

Query on the connection reserved by a transaction.

### `queryTransactionOrNull`

Query while explicitly mapping SQL failure to null on the reserved connection. A null result keeps an active transaction available for explicit rollback.

### `executeTransaction`

Execute on the connection reserved by a transaction.

### `executeTransactionOrNull`

Execute on a transaction while returning null for a failure the caller maps.

### `commit`

Commit and consume a transaction capability.

### `rollback`

Roll back and consume a transaction capability.


## Re-exported types

- `Database` — [std.dbTypes](../dbtypes/)
- `Transaction` — [std.dbTypes](../dbtypes/)
- `SqlValue` — [std.dbTypes](../dbtypes/)
