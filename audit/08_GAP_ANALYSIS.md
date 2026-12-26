# Gap Analysis — TRACE

## P0 — Data governance and deployment safety

- **TR-P0-01 — No individual identity or tenant boundary.** Production uses four long-lived role bearer tokens. `actor_context` identifies the role token (e.g. `trace-analyst`), not a named person; the inspected schema has no tenant/provider organisation ownership. This cannot support a multi-customer payment SaaS safely. Add IdP/SSO, named users, provider/workspace tenant IDs and data scoping on every query/job/export.
- **TR-P0-02 — Demo mode is the default.** `APP_ENV` defaults to `demo` in app lifespan/security middleware. Demo mode accepts caller-supplied `X-Actor` and `X-Role` headers, including `admin`. A misconfigured hosted deployment that omits `APP_ENV=production` exposes demo authorization semantics. Hosted startup must fail closed unless explicit secure mode and required secrets/tenant settings are present.
- **TR-P0-03 — Pseudonymization is caller-asserted.** Transaction schema validates token strings but does not prove they are irreversible pseudonyms. An ingester can accidentally submit PAN/phone/device identifiers directly. Add provider-side tokenization contracts and schema/ingestion controls; never receive raw PAN/CVV/bank credentials.
- **TR-P0-04 — Synthetic marker can be accepted in production.** `TransactionIngest.synthetic` defaults true and `ingest_transactions` persists caller-provided value without rejecting `synthetic=true` in production. Test/demo records could contaminate a real assessment dataset. Production ingestion must enforce source provenance and reject/segregate synthetic records.
- **TR-P0-05 — Shared role tokens are not auditable identity.** All users holding the same analyst token share the same audit actor; revocation, user attribution, session control and least-privilege cannot be reliably applied per operator.
- **TR-P0-06 — Production docs/OpenAPI paths remain publicly exempt from bearer gate.** /docs, /openapi.json and /redoc bypass middleware auth. Decide whether public schema exposure is intended; if not, disable or protect these routes in production.

## P1 — Model validity and decision governance

- **TR-P1-01 — Synthetic benchmark overfit risk.** The committed 1.00 F1 uses deterministic generated labels/patterns. It is not evidence of real fraud accuracy, base-rate performance or false-positive burden.
- **TR-P1-02 — No independent human-labelled provider dataset or temporal external validation.** Build separate train/validation/holdout data at merchant/provider level, with leakage review and realistic class prevalence.
- **TR-P1-03 — Risk score meaning.** Weighted rule components + Isolation Forest + graph risk need calibration, stability and subgroup analysis. A score is not probability and must not drive blocking.
- **TR-P1-04 — Graph false association.** Shared pseudonymous device/customer/settlement identifiers can arise legitimately (families, shared terminals, devices, aggregators). Require investigation context and evidence before adverse action.
- **TR-P1-05 — Outcome/label quality.** `scenario_label` and generated labels are synthetic; real adjudication outcomes need consistent definitions, reviewer QA and appeal/correction.
- **TR-P1-06 — Intervention workflow.** Reviewer approval is represented, but independence, dual control, audit integrity and policy on adverse actions need formal ownership.

## P2 — Reliability and enterprise operations

- Idempotent ingestion, late/out-of-order events, provider reconciliation and deduplication.
- Encryption at rest/in transit, token/key vault, rotation and secret scanning.
- Data retention/deletion, subject rights, incident and breach handling.
- Backup/restore, observability, model/drift monitoring, SLO and support.
- API rate limits, batch back-pressure, role/token revocation and audit integrity.
- Production load and tenant-level isolation tests.