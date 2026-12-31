---
title: "std.db"
---

导入方式：`import db from "std.db"`。

以下声明对应 v1.2.0-rc.3 标准库，并已使用 macOS ARM64 v1.2.0-rc.3 候选发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

## 导出声明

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

## 接口说明

### `open`

打开 SQLite 数据库并创建有界连接池。

### `query`

执行参数化查询，以独立值的形式返回结果行。

### `querySync`

在当前执行所有者上同步执行有界读取；此操作不创建 `Task`，写入和事务仍为异步操作。

### `observeRevision`

在数据库的固定连接上观察外部提交；`null` 表示无法同步观察。

### `queryOrNull`

执行读取，将数据库失败映射为 `null` 交由调用方处理；若失败需要使任务拒绝并保持可见，请使用 `query`。

### `execute`

执行参数化语句并返回受影响的行数。

### `executeOrNull`

执行写入，调用方显式处理映射后的数据库失败。

### `close`

等待现有使用者结束后关闭连接池，并使其能力句柄失效。

### `executeBatchOrNull`

在一个事务中执行一批绑定参数的写入语句；SQL 失败时回滚并返回 `null`。

### `begin`

开始隔离事务；事务完成前独占连接池中的一个连接。

### `queryTransaction`

在事务保留的连接上执行查询。

### `queryTransactionOrNull`

在事务保留的连接上查询，并将 SQL 失败映射为 `null`。返回 `null` 后活动事务仍可显式回滚。

### `executeTransaction`

在事务保留的连接上执行语句。

### `executeTransactionOrNull`

在事务中执行语句，并将调用方处理的失败映射为 `null`。

### `commit`

提交事务并消耗其能力句柄。

### `rollback`

回滚事务并消耗其能力句柄。


## 重导出的类型

- `Database` — [std.dbTypes](../dbtypes/)
- `Transaction` — [std.dbTypes](../dbtypes/)
- `SqlValue` — [std.dbTypes](../dbtypes/)
