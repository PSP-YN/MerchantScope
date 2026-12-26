# Database and Data Architecture — TRACE

## Entities observed in SQLAlchemy

`merchants`, `merchant_profiles`, `transactions`, `merchant_events`, `behavioural_features`, `risk_assessments`, `risk_signals`, `entity_nodes`, `entity_edges`, `investigations`, `interventions`, `investigation_notes`, `audit_logs`.

## Positive signals

- Normalised relational tables with FK relationships and indexes for merchant/time and entity lookups.
- Pseudonymous customer/device/settlement token fields are separate from transaction amounts/status.
- Risk assessments retain component JSON and signal records.
- Investigations and intervention proposals are separate from transaction rows.
- Synthetic state is stored as an explicit boolean marker.
- Alembic migration baseline exists for PostgreSQL deployment.

## Critical gaps

- No provider/workspace tenant entity or tenant_id on merchant, transaction, investigation, graph or audit records was found in inspected models.
- No per-user identity or ownership relationship exists for access filtering.
- Token fields are plain strings; ingestion does not prove irreversibility or reject direct identifiers.
- `amount` uses SQLAlchemy Float; financial amount storage should use integer minor units or fixed precision Decimal with explicit currency.
- `synthetic` can be caller-provided on transaction ingest; production path does not visibly prohibit it.
- Audit log has normal ORM fields; append-only/tamper-evident enforcement is not established.
- The first Alembic revision uses `Base.metadata.create_all` / `drop_all`, not explicit migration DDL; validate future schema upgrades/downgrades carefully.
- Retention and deletion rules for transaction data, entity graphs and derived assessments are not documented as operational controls.

## Required schema work

Add tenant/provider, user, role, membership, dataset/source and model-version entities; tenant-scoped FKs and constraints; ingestion idempotency key; source/processing timestamps; immutable assessment snapshot; fixed precision currency; data-retention/deletion policies and auditable privileged operations.

No database or migration was executed in this audit.