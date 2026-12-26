# Cybersecurity Audit — TRACE

**Scope:** targeted source review of FastAPI auth middleware, role dependency, data models, ingestion, intervention workflow and project security docs. Not a penetration test.

## Positive controls

- Production startup refuses to run unless four distinct role tokens of at least 32 characters are set.
- Production requires PostgreSQL DATABASE_URL and applies Alembic head at startup.
- Global middleware checks bearer token for non-health/non-OpenAPI requests.
- Endpoint-level role gates separate analyst/investigator/reviewer/admin capabilities.
- Intervention proposals are stored pending and approval is a separate endpoint requiring reviewer/admin role.
- Synthetic scenario execution, benchmark evaluation and reseed are explicitly disabled when APP_ENV=production.
- CORS origin list is configurable and credentials are disabled.
- README clearly states no payment is declined, frozen or blocked.

## Findings

| ID | Severity | Finding | Remediation |
|---|---|---|---|
| TR-SEC-01 | Critical | Demo mode is default and accepts caller-supplied X-Role including admin; environment misconfiguration can expose admin functionality. | Fail-closed production deployment policy, explicit APP_ENV validation and hosting guard. |
| TR-SEC-02 | High | Static shared role tokens provide no named-user identity, MFA, session lifecycle or individual revocation. | OIDC/SSO, per-user JWTs, MFA and audit identity. |
| TR-SEC-03 | High | No tenant/provider isolation in inspected data model. | Tenant IDs, constraints and authorization filters across all entities and graph lookups. |
| TR-SEC-04 | High | Transaction ingestion accepts caller-supplied synthetic=true in production. | Reject synthetic in production; source-controlled provenance and segregated test dataset. |
| TR-SEC-05 | High | Pseudonymous token fields are arbitrary strings; API cannot ensure the caller removed/replaced personal identifiers. | Provider-side tokenization, schema contract, DLP/validation and no PAN/CVV acceptance. |
| TR-SEC-06 | High | Audit actor is role token label, not unique operator; admin can both propose and approve. | Named user audit and independent maker-checker policy. |
| TR-SEC-07 | Medium | /docs, /openapi.json and /redoc bypass production bearer check. | Disable or protect documentation endpoints outside dev. |
| TR-SEC-08 | Medium | Audit log is an ordinary SQLAlchemy table in the inspected model; append-only/tamper-evident enforcement not established. | Database privileges/triggers, external audit sink and integrity controls. |
| TR-SEC-09 | Medium | Float is used for transaction amounts. | Decimal/NUMERIC or integer minor units with currency metadata. |
| TR-SEC-10 | Medium | Rate limiting, request quotas, batch replay/idempotency and abuse controls were not established by the inspected API. | Gateway quotas, idempotent external IDs, ingestion back-pressure and monitoring. |

## Threat model

Assets: merchant profiles, transaction amounts/status/time, pseudonymous entity links, risk signals/assessments, investigation notes/outcomes, intervention approvals, provider tokens and audit records. Actors: compromised role token, malicious provider/operator, insider, malicious data ingester, compromised deployment environment and model/data poisoning source.

## Required verification

- Demo mode cannot run on hosted production; auth regression for every route and role.
- Cross-tenant data access tests after tenant support is added.
- Token lifecycle/rotation/revocation and named identity audit tests.
- Synthetic flag and source provenance enforcement.
- Pseudonymization validation and PII/DLP negative cases.
- Independent maker-checker and self-approval rejection.
- Audit tampering, DB privilege and backup/restore tests.
- Independent AppSec and privacy assessment before real payment data.