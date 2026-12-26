# Audit Limitations — TRACE

1. Remote GitHub APIs cannot inspect local uncommitted files, ignored files, local-only branches or unpushed commits.
2. Tests, evaluation, lint/typecheck, frontend build and Playwright were not run in this session.
3. No live PostgreSQL production deployment or migration history was queried.
4. No payment-provider or PayU integration exists in inspected files; no real payment data was accessed.
5. No named-user SSO, per-user MFA, tenant isolation or provider access model was tested; the inspected data model lacks these structures.
6. No source tokenization, DLP or real pseudonymous identifier validation was performed.
7. No real labelled fraud dataset, external holdout, base-rate calibration, fairness analysis or drift validation was conducted.
8. No penetration test, privacy/legal review, retention/deletion, backup/restore or incident exercise was performed.
9. No customer interviews, paid pilot, contract, revenue, saved analyst hours or fraud loss prevented were verified.
10. Not all source files, all routes, frontend components, dependencies, model code and deployment settings were exhaustively inspected.
11. Audit documentation only; no product code, DB, deployment, credentials or Actions config was changed.