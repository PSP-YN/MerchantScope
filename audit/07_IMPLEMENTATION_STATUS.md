# Implementation Status — TRACE

| Area | Status | Evidence / limitation |
|---|---|---|
| Backend API | Implemented in repo | FastAPI routes and Pydantic schemas present; not run in this audit. |
| Data model | Implemented in repo | SQLAlchemy models for merchants, profiles, transactions, events, features, assessments, graph, investigations, interventions and audit. |
| Production database | Partially implemented | PostgreSQL URL and Alembic path supported; migration is a metadata create_all/drop_all bootstrap. |
| Demo dataset | Implemented | Deterministic synthetic scenarios, ~100 merchants and ~40,000 transactions/90 days per README. |
| Risk scoring | Implemented in code | Deterministic weighted/rule signals + Isolation Forest + graph features. |
| Context review | Implemented | Reviewer/investigator verification states. |
| Investigation workflow | Implemented | Assignment, status, notes and verification request. |
| Intervention governance | Implemented in code | Investigator/admin propose; reviewer/admin approve/reject; no consequential payment API. |
| Authentication | PARTIAL / NOT PRODUCTION-GRADE | Four static role bearer tokens; no individual user/session, SSO or per-user identity. |
| Tenant isolation | NOT IMPLEMENTED / NOT ESTABLISHED | No organization/provider tenant field/model observed in inspected schema. |
| Synthetic benchmark | Implemented, synthetic only | 100 generated merchants; 40 positive scenarios and 60 normal/legitimate scenarios; result reported 1.0 F1. |
| Tests/CI | Test code and workflow present | 6 pytest test functions; Playwright E2E; CI config exists; not executed in this audit. |
| Production readiness | NOT APPROVED | Explicit README production boundary requires provider integration, identity, tenant isolation, secrets, privacy, independent validation and governance. |
| Revenue/traction | NOT VALIDATED | No payment provider, paid customer, real merchant or contract verified. |