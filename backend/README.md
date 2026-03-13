# TheThirdEye API (NestJS)

The backend is built with **NestJS** (TypeScript) for structure, dependency injection, and maintainability. The roadmap lists Node.js/Express; NestJS is the chosen Node.js framework for this codebase.

## Run

- `npm run dev` – start with watch mode
- `npm run build` – compile to `dist/`
- `npm run start` – run compiled app

## Structure

- `src/main.ts` – bootstrap, CORS, cookie-parser
- `src/app.module.ts` – root module
- `src/db/` – global in-memory store (users, projects)
- `src/auth/` – register, login, me, roles, JWT (cookie + Bearer)
- `src/projects/` – CRUD projects (auth required)
- `src/monitoring/` – Defender & PagerDuty webhooks
- `src/wallets/` – Safe{Wallet} + policy engine
- `src/audit-requests/` – audit request CRUD
- `src/bounty/` – Immunefi-style config
- `src/compliance/` – SOC 2 scope
- `src/risk-dashboard/` – summary + wallet balances
- `src/exchange-security/` – Solidus-style trade/anomaly
- `src/automation/` – control validation, compliance score
- `src/metrics/` – Prometheus metrics at `GET /metrics`

## Port

Default: `4000` (set `PORT` to override).
