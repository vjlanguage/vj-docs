---
title: "std.db"
---

导入方式：`import db from "std.db"`。

以下声明对应 v1.0.0-rc.2 标准库，并已使用 macOS ARM64 发行包检查导入。导入检查不代表每个操作或其他平台均已验证。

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
