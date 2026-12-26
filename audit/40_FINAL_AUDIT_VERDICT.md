# Final Audit Verdict — TRACE / MerchantScope

## Verdict

**FUNCTIONAL HACKATHON PROTOTYPE — NOT APPROVED FOR REAL PAYMENT DATA OR PRODUCTION RISK DECISIONS.**

## What exists

- FastAPI backend with SQLAlchemy data models and Alembic baseline.
- Merchant and transaction ingestion APIs.
- Merchant-specific features, weighted risk signals, Isolation Forest and NetworkX relationships.
- Context event review, investigation management, verification requests, proposed intervention and reviewer approval records.
- Synthetic scenario generator and a committed model evaluation report.
- Next.js frontend, Playwright workflow and CI configuration.

## What the evidence does not prove

- The 1.00 F1 synthetic benchmark is not real fraud accuracy.
- No payment-provider/PayU integration or real merchant/customer/payment/settlement data.
- No tenant isolation or named-user SSO.
- No provider-side tokenization enforcement.
- No independent model validation or outcome adjudication.
- No real intervention governance, external audit, security certification or customer contract.
- No tests/build/CI execution was run in this audit.

## Source-level release blockers

1. Demo environment is the default and accepts X-Role; public deployment must fail closed.
2. Shared role tokens do not identify individual staff or support per-user revocation.
3. No tenant/provider IDs or data scoping found in ORM schema.
4. Transaction ingestion trusts caller-supplied synthetic marker.
5. Pseudonymization is a caller contract, not enforced.
6. Admin can propose and approve intervention through the role model; implement separate named maker/checker.
7. Public OpenAPI/docs routes are exempt from the production auth gate.
8. SQLAlchemy Float is used for transaction amount.
9. Audit log is not shown to be append-only/tamper-evident.

## Company potential

A fintech B2B decision-support company is plausible if a provider grants access to authorized data and a shadow-mode pilot demonstrates analyst value. That evidence is absent today. The next milestone is a secure data-access agreement and real-data validation—not more synthetic scenarios or UI features.

## Limitations

Remote GitHub review only; not every code path opened. No tests, build, CI, model rerun, PostgreSQL deployment, real payment feed, penetration test, privacy/legal review, customer interview or paid pilot was performed. Local working-tree changes were not visible.

**Repository audit status: PARTIAL / NOT COMPLETE.**