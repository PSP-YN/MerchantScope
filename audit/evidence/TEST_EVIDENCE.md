# Test Evidence — TRACE / MerchantScope

## Test files/configuration

- Six pytest functions in `backend/tests/test_api.py`.
- One Playwright E2E scenario in `frontend/e2e/trace-workflow.spec.ts`.
- CI file runs Alembic migration against SQLite, Pytest, evaluation report, frontend install/build and Playwright Chromium.

## Committed benchmark

The 11 Nov 2026 synthetic report contains 100 generated merchants, 40 generated positive scenarios and 60 normal/legitimate-change cases. TRACE reports precision=1, recall=1, F1=1, 0 false positives, 0 false negatives, mean synthetic detection delay 1.65 days. This is a generated scenario benchmark only, explicitly not real-world payment performance.

## This audit session

- Pytest: NOT RUN.
- Evaluation runner: NOT RUN.
- Frontend build/typecheck: NOT RUN.
- Playwright: NOT RUN.
- PostgreSQL deployment: NOT RUN.
- Real provider data or shadow-mode: NOT RUN.

CI configuration and committed report are artifacts, not independently rerun results.