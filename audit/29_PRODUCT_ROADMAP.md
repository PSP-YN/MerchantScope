# Product Roadmap — TRACE

## Phase 0 — Safe deployment and data contract (P0)

- Make production environment fail closed; demo only on localhost/test.
- Add named identity/SSO, per-user audit, tenant/provider model and tenant-scoped API/database filters.
- Add secure token/key lifecycle and provider-side pseudonymization contract.
- Reject synthetic transaction records in production and isolate all evaluation data.
- Add idempotent provider transaction IDs, replay protection, source timestamps and reconciliation.

## Phase 1 — Real integration pilot (P1)

- Secure one authorized payment-provider or acquirer design partner.
- Define lawful data purpose, scope, minimised fields, data-processing terms and retention.
- Ingest pseudonymous transaction feeds with source integrity and reconciliation counts.
- Keep alerts as human review queues only; no block/decline/freeze actions.
- Compare behavior drift with provider investigators' adjudicated outcomes.

## Phase 2 — Model validity (P1)

- Build an independently labelled real dataset and temporal/provider holdout.
- Measure precision, recall, false-positive case burden, latency and drift by segment.
- Benchmark against current rules/manual workflows and incumbent risk engines.
- Document confidence, cold-start and abstention.

## Phase 3 — Governance and operations (P1/P2)

- Independent maker/checker users, per-case policy, audit integrity and appeals.
- Privacy, legal, security, incident response, backups, monitoring and model change approval.
- Document support/SLO and deployment architecture.

## Phase 4 — Commercial product (P2)

- Multi-tenant enterprise deployment, SSO/SCIM, provider-specific adapters and private deployment.
- Annual enterprise contract based on measured investigation efficiency/risk review value.
- No automatic adverse payment actions without a separate, explicitly approved and independently validated governance programme.

## Non-goals for v1

Fraud verdicts, probability guarantees, automated merchant blocking, payment freezing/declining, customer identity inference, black-box risk scores and unreviewed graph guilt by association.