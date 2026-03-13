# Roadmap Implementation Status

This document summarizes what is implemented in code versus the full development roadmap (see `.cursor/plans/`). The plan file itself is not modified.

## How to log in

1. **Sign up:** Go to [Sign up](/auth/signup), enter email, password, name, and optional role. Submit. You are logged in and can “Go to dashboard”.
2. **Sign in:** Go to [Sign in](/auth/signin). Use the same email and password. You are redirected to the dashboard.
3. **Sign out:** Click “Sign out” in the nav (any dashboard or home). This calls the backend logout and redirects to sign-in.

All authenticated pages (dashboard, projects, risk, compliance, executive) redirect to sign-in if you are not logged in.

---

## Phase 1 (Months 1–4) — Implemented

| Item | Status | Notes |
|------|--------|------|
| Smart contract CI/CD (Slither, Echidna, MythX) | Done | `.github/workflows/smart-contract-security.yml`, `scripts/analysis/`, `contracts/` |
| Basic frontend (Next.js, auth) | Done | NextAuth + backend credentials, role-based dashboard |
| On-chain monitoring (Defender, PagerDuty) | Done | `backend/src/monitoring/`, webhooks |
| PostgreSQL / MongoDB / Redis | Done | Docker Compose; backend can use when configured |
| Wallet (Safe{Wallet}, policy engine) | Done | `backend/src/wallets/` |
| External audit runbook | Done | `docs/EXTERNAL_AUDIT_RUNBOOK.md`, `backend` audit-requests API |
| Immunefi runbook | Done | `docs/IMMUNEFI_BUG_BOUNTY_SETUP.md`, `backend` bounty API |
| Compliance (Vanta, SOC 2 scope) | Done | `docs/SOC2_SCOPE_AND_POLICIES.md`, `backend` compliance API |
| Risk dashboard MVP (Grafana, TVL) | Done | `backend` risk-dashboard, Grafana dashboards, frontend `/dashboard/risk` |

## Phase 2 (Months 5–9) — Implemented

| Item | Status | Notes |
|------|--------|------|
| Forta bots | Done | `forta-bots/` (flash loan, large transfer) |
| Certora runbook | Done | `docs/CERTORA_FORMAL_VERIFICATION.md` |
| Exchange security (Solidus-style) | Done | `backend` exchange-security API; frontend `/dashboard/exchange-security` (trade events, order book anomaly) |
| ML anomaly (stub) | Done | `GET /api/risk-dashboard/ml-anomaly` (TVL/transaction pattern stub); ready for model integration |
| Second audit runbook | Doc | Same flow as first; economic simulation in plan |
| SOC 2 Type I / ISO 27001 gap | Doc | In plan; compliance scope and controls in app |
| Incident response (war games, on-call) | Done | Alerts (P1–P4), playbooks API, Defender→alert creation, `docs/INCIDENT_RESPONSE_RUNBOOK.md`, Alerts dashboard page |

## Phase 3 (Months 10–18) — Implemented in app

| Item | Status | Notes |
|------|--------|------|
| Multi-tenant dashboard (CISO, Dev, Compliance, Executive) | Done | 15-role RBAC, role-based tiles and nav; `/dashboard`, `/dashboard/executive`, `/dashboard/compliance`, `/dashboard/risk`, `/dashboard/audits`, `/dashboard/monitoring`, `/dashboard/exchange-security` |
| API layer + SDK | Done | `GET /api`, `sdk/` client, REST APIs documented in plan |
| Automated control validation | Done | `GET/POST /api/automation/control-validation`, compliance posture score |
| Audit log for actions | Done | `GET /api/audit-log` (Super Admin / Org Admin); logs auth.register, auth.login, project.create, audit_request.create |

## Backend (NestJS)

- **Auth:** Register, login, logout, me, roles (JWT cookie + Bearer). Role in JWT payload for guards.
- **Projects:** CRUD (auth required); project create logged to audit log.
- **Risk dashboard:** Summary, wallet balances, `GET /api/risk-dashboard/ml-anomaly` (stub).
- **Compliance:** Scope get/put (put restricted by role), control validation.
- **Wallets:** Safe info/balances, policy get/set/check.
- **Audit requests, bounty, monitoring webhooks, exchange-security, metrics:** Implemented.
- **Audit log:** `GET /api/audit-log?limit=100` (Super Admin, Organization Admin only). Logs: auth.register, auth.login, project.create, audit_request.create.
- **Alerts:** `GET/POST/PATCH /api/alerts` (P1–P4 severity, status, source). Defender webhook creates alerts automatically. Roles: Security Lead, Security Analyst, Compliance Lead, DevOps Engineer, Org Admin, Super Admin.
- **Playbooks:** `GET /api/playbooks`, `GET /api/playbooks/:id` – incident response playbooks by severity.

## Frontend

- **Home:** Sign in / Sign up; when logged in, Dashboard and New project.
- **Auth:** Sign in (credentials + Google), Sign up (with role), Sign out (backend logout).
- **Dashboard:** Role-based tiles and nav (all 15 roles); Risk, Compliance, Executive, Audits, Monitoring, Exchange Security sub-pages.
- **Projects:** List, create (role-restricted), detail (code upload).
- **Exchange security:** Report trade event, check order book anomaly by symbol (roles: Security Analyst, Security Lead, Org Admin, Super Admin).
- **Alerts:** `/dashboard/alerts` – list/filter P1–P4 alerts, create manual alert, update status; view playbooks (Security Lead, Security Analyst, Compliance Lead, DevOps Engineer, Org Admin, Super Admin).

## Docker

- Full stack: `docker compose up -d --build` (frontend, backend, Postgres, MongoDB, Redis, Prometheus, Grafana).
- Dev mode: `docker compose -f docker-compose.yml -f docker-compose.dev.yml up`.
