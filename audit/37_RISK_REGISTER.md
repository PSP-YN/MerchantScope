# Risk Register — TRACE

| ID | Risk | Severity | Mitigation |
|---|---|---|---|
| TR-R01 | Demo authorization accidentally deployed on public endpoint | Critical | Fail-closed environment, hosted deployment guard, regression test. |
| TR-R02 | Shared role token compromised | High | Individual OIDC identities, MFA, sessions and per-user revocation. |
| TR-R03 | Cross-provider/tenant data leakage | Critical | Tenant-scoped schema, queries, API tests and independent review. |
| TR-R04 | Real PII/card data ingested instead of pseudonymous identifiers | Critical | Provider-side tokenization, DLP/validation and explicit schema contract. |
| TR-R05 | Synthetic records contaminate production model | High | Reject synthetic flags in production and isolate test database. |
| TR-R06 | Model false positives harm legitimate merchants | Critical | Human-only review, real-data validation, appeals and no automatic blocking. |
| TR-R07 | Model false negatives miss suspicious behavior | High | Independent holdout, drift monitoring, conservative claim and baseline comparison. |
| TR-R08 | Shared-device graph creates guilt by association | High | Contextual evidence, independent corroboration and analyst adjudication. |
| TR-R09 | Audit trail cannot identify actual operator | High | Named actor identity and tamper-evident logging. |
| TR-R10 | Admin self-approves intervention | High | Independent maker/checker with distinct named users. |
| TR-R11 | Provider integration replay/duplicate/drop | High | Idempotency, signed events, timestamps and reconciliation. |
| TR-R12 | Financial precision/currency error | Medium/High | Decimal/minor units, currency metadata and reconciliation tests. |
| TR-R13 | No buyer willingness to pay/incumbent displacement | High | Paid shadow-mode pilot and measurable investigator value. |
| TR-R14 | Data retention and breach obligation unmanaged | High | Retention/deletion, incident, legal and security programme. |

Severity is preliminary; likelihood/residual risk require a real-provider architecture and threat review.