# Technical Architecture — TRACE

## Current architecture

```mermaid
flowchart TD
  PSP[Payment-provider data source - not connected] --> TOKEN[Provider-side pseudonymization - required]
  TOKEN --> API[FastAPI ingestion API]
  API --> DB[(SQLAlchemy / SQLite demo or PostgreSQL)]
  DB --> FEATURES[Merchant-specific features]
  FEATURES --> RULES[Statistical and rules engine]
  FEATURES --> IF[Isolation Forest]
  DB --> GRAPH[NetworkX pseudonymous entity graph]
  RULES --> SCORE[Weighted explainable review score]
  IF --> SCORE
  GRAPH --> SCORE
  SCORE --> UI[Next.js analyst workbench]
  UI --> CASE[Investigation / context review]
  CASE --> GOV[Intervention proposal]
  GOV --> APPROVAL[Separate reviewer approval]
  APPROVAL --> LOG[Operational audit records]
```

## Assessment

- Monolithic FastAPI + SQLAlchemy + PostgreSQL is a reasonable early architecture. A distributed streaming stack is not justified until throughput/latency are measured.
- Merchant-specific baseline features, rule explanations, graph signals and review workflow create a coherent decision-support flow.
- Production auth currently consists of shared role tokens, not identity federation. No tenant boundary was found in inspected ORM models.
- Synthetic scenario generator and evaluation are intentionally disabled in production, but the ingestion schema still accepts a caller-provided synthetic flag.
- The initial Alembic revision delegates to SQLAlchemy `Base.metadata.create_all` and downgrade uses `drop_all`; future production schema evolution needs explicit versioned DDL/data migrations and rollback discipline.
- Risk model version, feature definitions, source provenance and decision thresholds need version snapshots on every assessment to make historical outcomes reproducible.

## Target architecture

- Identity provider/SSO → named user → organisation/provider tenant → role + attribute-based access.
- Provider data gateway performs irrecoverable tokenization before transaction ingestion; raw payment identifiers never enter TRACE.
- Versioned event ingestion contract includes provider, tenant, merchant, external ID, source timestamp, ingestion timestamp, source quality and synthetic/demo flag controlled by trusted environment.
- Idempotent append-only transaction event store and derived materialized features.
- Model registry snapshots version, feature pipeline, weight config, training/evaluation report and threshold policy.
- Investigation, context, reviewer decision and any downstream action remain separated; no automatic decline/freeze.
- Audit log is tamper-evident, tenant-scoped and attributable to individual operators.