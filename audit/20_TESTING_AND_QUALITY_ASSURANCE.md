# Testing and QA — TRACE

## Test files observed

- `backend/tests/test_api.py`: six pytest test functions covering synthetic dashboard, merchant detail, scenario pipeline, investigation/verification/audit, graph/evaluation and merchant/transaction ingestion.
- `frontend/e2e/trace-workflow.spec.ts`: one Playwright workflow for command center, merchant investigation and scenario simulator.
- `.github/workflows/ci.yml`: backend migration + pytest + evaluation report; frontend install/build/Playwright.

## Project-reported / configured checks

CI configuration defines:
- Python 3.11 dependency install.
- Alembic migration against SQLite.
- Pytest.
- Synthetic evaluation script and artifact upload.
- Node 22, npm install, Playwright Chromium, Next production build and E2E.

Workflow configuration is not proof the current branch passed CI. No CI run was retrieved or executed in this audit.

## This audit session

- Pytest: NOT RUN.
- Evaluation runner: NOT RUN.
- Frontend build/typecheck: NOT RUN.
- Playwright: NOT RUN.
- PostgreSQL staging: NOT RUN.
- Production auth, provider integration or load tests: NOT RUN.

## Required tests before pilot

1. Environment fail-closed: missing APP_ENV on hosted runtime cannot select demo.
2. All routes: anonymous, analyst, investigator, reviewer and admin matrix.
3. Named-user and tenant isolation once introduced.
4. Admin cannot self-approve interventions; separate user identity required.
5. Synthetic ingestion rejected in production; synthetic rows remain isolated.
6. Provider tokenization: PAN/phone/account identifiers rejected or irreversibly tokenized before API.
7. Out-of-order, duplicate, replayed and late transaction ingestion.
8. Merchant baseline cold-start and sparse history abstention.
9. Model drift, category shift and false-positive burden across real temporal holdouts.
10. Graph false association, shared POS/device/network and settlement aggregator cases.
11. Float/precision and currency handling.
12. Audit integrity, retention/deletion, backup and restore.
13. Production Postgres migration and concurrent batch ingestion/load.
14. Accessibility, keyboard navigation and operational usability for investigations.