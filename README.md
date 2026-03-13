# TheThirdEye

Web3 Security Operating System — smart contracts, on-chain monitoring, wallets, exchange security, compliance.

## Stack

- **Frontend:** Next.js, TypeScript, Tailwind. Auth via NextAuth (Google + credentials).
- **Backend:** NestJS (TypeScript), JWT (cookie + Bearer). See `backend/README.md`.
- **CI/CD:** GitHub Actions — Slither, Echidna, MythX on `contracts/`.
- **Infra:** Docker Compose — frontend, backend, Postgres, MongoDB, Redis, Prometheus, Grafana.

## Run with Docker (recommended)

Everything is managed via Docker Compose. Create a `.env` from `.env.docker.example` (or leave a minimal `.env`) so Compose can load variables, then:

```bash
cp .env.docker.example .env
# Optionally edit .env: JWT_SECRET, NEXT_PUBLIC_BACKEND_URL, FRONTEND_URL
docker compose up -d --build
```

- **Frontend:** http://localhost:3000  
- **Backend API:** http://localhost:4000  
- **Grafana:** http://localhost:3001 (admin / admin)  
- **Prometheus:** http://localhost:9090  

Stop: `docker compose down`. Logs: `docker compose logs -f backend frontend`.

**Dev mode (hot reload):**

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Backend and frontend run with source mounted and `npm run dev`.

## Run without Docker

1. Copy `.env.example` to `.env`. Set `JWT_SECRET`, `NEXTAUTH_SECRET`.
2. `npm install && npm run dev` — Frontend: http://localhost:3000, Backend: http://localhost:4000
3. Optional: `docker compose up -d` for Postgres, MongoDB, Redis, Prometheus, Grafana only (then run backend/frontend on host).

## Scripts

- `npm run dev` — Frontend + backend (host)
- `npm run build` — Build both
- `npm run dev:backend` / `npm run dev:frontend` — One at a time
- `npm run analyze:slither` / `npm run analyze:echidna` — Contract analysis
- `npm run test:api` — Smoke-test API (backend must be running)

## API

- `GET /health` — Health
- `GET /api` — API info
- `GET/POST /api/auth/*` — Register, login, me, roles
- `GET/POST /api/projects/*` — Projects (auth)
- `GET /api/risk-dashboard`, `GET /api/compliance/scope`, `GET /api/automation/control-validation`
- `GET /metrics` — Prometheus

Docs: `docs/`, `RBAC_USER_ROLES_COMPLETE_DOCUMENTATION.md`, roadmap in `.cursor/plans/`.
