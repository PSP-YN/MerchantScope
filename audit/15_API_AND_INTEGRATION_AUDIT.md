# API and Integration Audit — TRACE

## API coverage observed

- Health, dashboard, risk config, merchant create/list/detail, transaction batch ingestion, merchant assessment/features, transaction listing, relationship graph, scenario execution, context declaration/review, investigations, verification requests, intervention proposal/approval, audit retrieval and synthetic evaluation.
- Production middleware checks a bearer token for all non-health/non-OpenAPI routes when `APP_ENV=production`.
- Role dependency checks allowed role for write/decision endpoints.
- Scenario simulation, benchmark evaluation and admin reseed are blocked in production mode.
- CORS origins are configured by environment variable and credentials are disabled.

## Current external integration

No payment-provider or PayU integration exists. API accepts normalized transaction batches supplied by caller. It depends on the integrator to supply pseudonymous customer/device/settlement tokens.

## API findings

- Batch ingestion accepts up to 1,000 records and trusts caller-supplied `synthetic` boolean; production should reject/segregate synthetic events.
- API does not implement provider OAuth/mTLS, webhook signature verification, sequence/replay contract, idempotency or source reconciliation in the inspected surface.
- Role bearer tokens are shared by role, not named human identity.
- Read endpoints return the whole merchant portfolio/investigation set for any authenticated role token; without tenant IDs, one deployment is a single shared dataset.
- /docs, /openapi.json and /redoc are exempt from auth middleware in production; document this intentional exposure or protect them.

## Required integration design

Use an authorized payment-provider connector with signed requests or mutually authenticated transport, tokenization at source, event IDs, timestamp validation, replay protection, idempotent ingestion, reconciliation counts and dead-letter handling. Never receive PAN/CVV/bank credentials.