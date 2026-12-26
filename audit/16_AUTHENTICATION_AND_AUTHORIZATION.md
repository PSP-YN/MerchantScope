# Authentication and Authorization — TRACE

## Authentication implementation

When `APP_ENV=production`, FastAPI requires one of four configured static bearer tokens: analyst, investigator, admin or reviewer. Each token must be at least 32 characters and distinct. `actor_context` derives the role from the bearer token and ignores caller-supplied `X-Role` in production. Development/demo/test accepts caller-supplied `X-Actor` and `X-Role` headers.

## Findings

- **TR-AUTH-01 (High): shared role tokens are not individual identity.** Every person using the analyst token is recorded as actor `trace-analyst`; the system cannot identify a named operator, revoke one user's access or apply per-user session/MFA controls.
- **TR-AUTH-02 (High): no provider tenant or workspace access model.** The inspected ORM has no user, organisation/provider, membership or tenant_id tables/columns. All authenticated production role tokens share the same merchant dataset.
- **TR-AUTH-03 (High): demo is the default environment.** If `APP_ENV` is absent or misconfigured in a hosted deployment, demo mode accepts caller-supplied roles, including admin. Production deployment must fail closed and reject non-production mode outside localhost/test.
- **TR-AUTH-04 (Medium): admin role is not separated from reviewer role at person level.** Admin is allowed to propose and approve interventions; the same admin credential could act as both maker and checker. Require distinct named users and prohibit self-approval.
- **TR-AUTH-05 (Medium): OpenAPI docs are exempt from the production middleware gate.** Confirm exposure is intentional and does not leak sensitive integration details.

## Required target

Integrate enterprise IdP/SSO or provider-managed OIDC; derive named user and tenant from signed identity claims; role/attribute-based policy on every endpoint; per-user session, MFA and revocation; user-specific audit identity; tenant-scoped queries; independent maker/checker approval. Keep demo auth hardcoded to local environment only.