---
name: postgres-lock-guard
description: Audit PostgreSQL migrations for locking DDL statements and rewrite them into safe zero-downtime migrations.
---

# PostgreSQL Lock Guard

1. Inspect every `.sql` migration file in the change set.
2. Flag table-locking DDL: `CREATE INDEX` without `CONCURRENTLY`, `ALTER COLUMN TYPE`, `ADD COLUMN ... NOT NULL` without safe default, `SET NOT NULL` without validated `CHECK`, `DROP TABLE`, `TRUNCATE`, and `LOCK TABLE`.
3. Propose expand-and-contract zero-downtime rewrites.
4. Confirm `lock_timeout` and rollback notes are documented before approval.
