# Feature Inventory — TRACE

| Feature | Source evidence | Status | Verification boundary |
|---|---|---|---|
| Portfolio dashboard | FastAPI dashboard route and Next.js UI | Implemented in repo | No production data/tenant exercise. |
| Merchant onboarding | `POST /api/merchants`, Merchant/Profile models | Implemented in code | Admin role required; no real institution onboarding tested. |
| Batch transaction ingestion | `POST /api/transactions/ingest`, Pydantic batch schema | Implemented in code | Max batch 1,000; synthetic flag accepted from payload; no provider adapter tested. |
| Merchant-specific behavior features | `analytics.py`, 60/30-day docs | Implemented in code | No live representative dataset. |
| Rule-based anomaly signals | `engine.py` | Implemented in code | Heuristics, not calibrated fraud probability. |
| Isolation Forest | Analytics/model methodology | Implemented in code | Unsupervised signal; no real-data validation. |
| Pseudonymous entity graph | NetworkX / entity nodes and edges | Implemented in code | Shared identifiers are leads, not proof. |
| Declared context events | MerchantEvent schema and API | Implemented in code | Default unverified; investigator/reviewer review. |
| Investigation workbench | Case, note, verification and assignment endpoints | Implemented in code | Role-level bearer tokens only in production prototype; no per-user identity. |
| Intervention proposal/approval | Proposal endpoint and separate reviewer approval | Implemented in code | No payment action executed; governance workflow not independently tested. |
| Audit records | AuditLog model and API reads | Implemented in code | No tamper-evident/append-only DB enforcement established. |
| Scenario simulator | Generator and `/api/scenarios/run` | Demo only; disabled in production | Synthetic ledger replacement and score re-run. |
| Model evaluation | Static baseline vs TRACE evaluator | Synthetic benchmark only | No real fraud ground truth or independent holdout. |
| Multi-tenant data separation | No tenant/org model observed | NOT IMPLEMENTED / NOT ESTABLISHED | Required before SaaS / shared provider deployment. |
| SSO/individual user identity | Role bearer tokens | NOT IMPLEMENTED | Four shared role tokens do not identify named users. |

## Key semantics

Risk score is an explainable review-priority index. Confidence is separate. Isolation Forest output is not a calibrated probability. Shared device/customer/settlement tokens are investigative leads, not evidence of guilt. Context events are unverified until reviewed. Interventions are proposals only.