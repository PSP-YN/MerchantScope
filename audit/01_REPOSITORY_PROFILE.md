# Repository Profile — TRACE / MerchantScope

**Audit snapshot:** 26 December 2026 (Asia/Kolkata)  
**Repository:** PSP-YN/MerchantScope (public, main; MIT license in repository).  
**Pre-audit source baseline:** 11 Nov 2026 project implementation plus 26 Dec 2026 audit note.  
**Recursive tree:** 71 paths, not truncated.  
**Portfolio score:** 71/100; portfolio-relative priority.

## Product identity

TRACE (Transaction Reality & Activity Consistency Engine) is a merchant-risk intelligence and investigation decision-support prototype for payment ecosystems. It compares merchant-specific historical baselines with current behavior, combines statistical deviation signals, category consistency, contextual events and pseudonymous entity graph relationships, then supports human investigation and reviewer-approved intervention proposals.

## Stack

- Backend: FastAPI, Pydantic, SQLAlchemy, Alembic.
- Data/analytics: SQLite local demo, PostgreSQL production option, Pandas, NumPy, scikit-learn Isolation Forest, NetworkX.
- Frontend: Next.js/React/TypeScript, Recharts, React Flow, Playwright.
- CI: GitHub Actions backend migration/pytest/evaluation job and frontend install/build/Playwright job.

## Repository structure

- `backend/app/`: API, configuration, security, models, analytics, generator and evaluation.
- `backend/migrations/`: Alembic schema bootstrap.
- `backend/tests/test_api.py`: FastAPI integration tests.
- `frontend/`: Next app, Vite-oriented source entry remnants, Playwright E2E and build config.
- `evaluation/`: benchmark runner and committed synthetic report.
- `docs/`: architecture, API, data dictionary, security, model methodology and evaluation.
- `scripts/dev.sh`: local startup helper.

## Data boundary

Committed data and benchmark are synthetic. The project explicitly states it is not connected to PayU and contains no real merchant, customer, payment or settlement records. Scores are review-priority indices, not fraud probabilities or findings of wrongdoing. No payment is declined, frozen or blocked by TRACE.

## Audit limitation

Targeted source review of API/security/model/evaluation/data/test files. No tests, build, real payment-provider integration, production database, deployment or customer pilot was run.